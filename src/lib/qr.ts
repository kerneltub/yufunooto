/**
 * Zero-dependency, offline ISO/IEC 18004 QR Code encoder (Byte mode, ECC Level M, Versions 1–10).
 * Generates deterministic boolean matrices and crisp inline SVG markup with zero external network calls.
 */

export interface QrMatrix {
	version: number;
	size: number;
	modules: boolean[][];
}

// Total codewords & ECC block geometry for Error Correction Level M (Versions 1..10)
// [totalDataCodewords, ecCodewordsPerBlock, group1Blocks, group1DataCodewords, group2Blocks, group2DataCodewords]
const VERSION_M_SPECS: ReadonlyArray<readonly [number, number, number, number, number, number]> = [
	[0, 0, 0, 0, 0, 0], // placeholder index 0
	[16, 10, 1, 16, 0, 0], // v1 (21x21)
	[28, 16, 1, 28, 0, 0], // v2 (25x25)
	[44, 26, 1, 44, 0, 0], // v3 (29x29)
	[64, 18, 2, 32, 0, 0], // v4 (33x33)
	[86, 24, 2, 43, 0, 0], // v5 (37x37)
	[108, 16, 4, 27, 0, 0], // v6 (41x41)
	[124, 18, 4, 31, 0, 0], // v7 (45x45)
	[154, 22, 2, 38, 2, 39], // v8 (49x49)
	[182, 22, 3, 36, 2, 37], // v9 (53x53)
	[216, 26, 4, 43, 1, 44] // v10 (57x57)
];

const ALIGNMENT_PATTERNS: ReadonlyArray<readonly number[]> = [
	[],
	[],
	[6, 18],
	[6, 22],
	[6, 26],
	[6, 30],
	[6, 34],
	[6, 22, 38],
	[6, 24, 42],
	[6, 26, 46],
	[6, 28, 50]
];

const VERSION_INFO_BITS: Record<number, number> = {
	7: 0x07c94,
	8: 0x085bc,
	9: 0x09a99,
	10: 0x0a4d3
};

// Precomputed GF(256) log / antilog tables with primitive polynomial 0x11d
const GF_EXP = new Uint8Array(512);
const GF_LOG = new Uint8Array(256);
{
	let x = 1;
	for (let i = 0; i < 255; i++) {
		GF_EXP[i] = x;
		GF_LOG[x] = i;
		x <<= 1;
		if (x & 0x100) x ^= 0x11d;
	}
	for (let i = 255; i < 512; i++) {
		GF_EXP[i] = GF_EXP[i - 255];
	}
}

function gfMul(a: number, b: number): number {
	if (a === 0 || b === 0) return 0;
	return GF_EXP[GF_LOG[a] + GF_LOG[b]];
}

function reedSolomonGenerator(degree: number): Uint8Array {
	let poly = new Uint8Array([1]);
	for (let i = 0; i < degree; i++) {
		const next = new Uint8Array(poly.length + 1);
		const factor = GF_EXP[i];
		for (let j = 0; j < poly.length; j++) {
			next[j] ^= poly[j];
			next[j + 1] ^= gfMul(poly[j], factor);
		}
		poly = next;
	}
	return poly;
}

function reedSolomonRemainder(data: Uint8Array, ecCount: number): Uint8Array {
	const gen = reedSolomonGenerator(ecCount);
	const rem = new Uint8Array(ecCount);
	for (let i = 0; i < data.length; i++) {
		const factor = data[i] ^ rem[0];
		rem.copyWithin(0, 1);
		rem[ecCount - 1] = 0;
		for (let j = 0; j < ecCount; j++) {
			rem[j] ^= gfMul(gen[j + 1], factor);
		}
	}
	return rem;
}

function selectVersion(byteLength: number): number {
	for (let v = 1; v < VERSION_M_SPECS.length; v++) {
		const countBits = v <= 9 ? 8 : 16;
		const totalBits = VERSION_M_SPECS[v][0] * 8;
		const neededBits = 4 + countBits + byteLength * 8;
		if (neededBits <= totalBits) return v;
	}
	throw new Error(`QR payload exceeds supported Version 10 capacity (${byteLength} bytes)`);
}

function encodeDataCodewords(bytes: Uint8Array, version: number): Uint8Array {
	const capacity = VERSION_M_SPECS[version][0];
	const bits: number[] = [];
	const pushBits = (value: number, length: number) => {
		for (let i = length - 1; i >= 0; i--) {
			bits.push((value >>> i) & 1);
		}
	};

	// Byte mode indicator = 0100
	pushBits(0b0100, 4);
	pushBits(bytes.length, version <= 9 ? 8 : 16);
	for (const b of bytes) {
		pushBits(b, 8);
	}

	const maxBits = capacity * 8;
	const terminator = Math.min(4, maxBits - bits.length);
	pushBits(0, terminator);
	while (bits.length % 8 !== 0) bits.push(0);

	const codewords = new Uint8Array(capacity);
	let byteIndex = 0;
	for (let i = 0; i < bits.length; i += 8) {
		let val = 0;
		for (let j = 0; j < 8; j++) val = (val << 1) | bits[i + j];
		codewords[byteIndex++] = val;
	}

	const padBytes = [0xec, 0x11];
	let padToggle = 0;
	while (byteIndex < capacity) {
		codewords[byteIndex++] = padBytes[padToggle++ & 1];
	}
	return codewords;
}

function interleaveCodewords(data: Uint8Array, version: number): Uint8Array {
	const [, ecPerBlock, g1Blocks, g1Data, g2Blocks, g2Data] = VERSION_M_SPECS[version];
	const dataBlocks: Uint8Array[] = [];
	const ecBlocks: Uint8Array[] = [];

	let offset = 0;
	for (let b = 0; b < g1Blocks; b++) {
		const block = data.slice(offset, offset + g1Data);
		offset += g1Data;
		dataBlocks.push(block);
		ecBlocks.push(reedSolomonRemainder(block, ecPerBlock));
	}
	for (let b = 0; b < g2Blocks; b++) {
		const block = data.slice(offset, offset + g2Data);
		offset += g2Data;
		dataBlocks.push(block);
		ecBlocks.push(reedSolomonRemainder(block, ecPerBlock));
	}

	const totalBytes = data.length + (g1Blocks + g2Blocks) * ecPerBlock;
	const result = new Uint8Array(totalBytes);
	let idx = 0;
	const maxDataLen = Math.max(g1Data, g2Data);
	for (let i = 0; i < maxDataLen; i++) {
		for (const block of dataBlocks) {
			if (i < block.length) result[idx++] = block[i];
		}
	}
	for (let i = 0; i < ecPerBlock; i++) {
		for (const block of ecBlocks) {
			result[idx++] = block[i];
		}
	}
	return result;
}

function formatInfoBits(mask: number): number {
	// Error correction Level M = 00
	const data = (0b00 << 3) | mask;
	let rem = data << 10;
	const poly = 0x537;
	for (let bit = 14; bit >= 10; bit--) {
		if ((rem >>> bit) & 1) {
			rem ^= poly << (bit - 10);
		}
	}
	return ((data << 10) | rem) ^ 0x5412;
}

function maskCondition(mask: number, r: number, c: number): boolean {
	switch (mask) {
		case 0:
			return (r + c) % 2 === 0;
		case 1:
			return r % 2 === 0;
		case 2:
			return c % 3 === 0;
		case 3:
			return (r + c) % 3 === 0;
		case 4:
			return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
		case 5:
			return ((r * c) % 2) + ((r * c) % 3) === 0;
		case 6:
			return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
		default:
			return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
	}
}

function penaltyScore(grid: boolean[][]): number {
	const n = grid.length;
	let penalty = 0;

	// Rule 1: 5+ consecutive same-color modules in rows/columns
	for (let r = 0; r < n; r++) {
		let runColor = grid[r][0];
		let runLen = 1;
		for (let c = 1; c < n; c++) {
			if (grid[r][c] === runColor) {
				runLen++;
			} else {
				if (runLen >= 5) penalty += 3 + (runLen - 5);
				runColor = grid[r][c];
				runLen = 1;
			}
		}
		if (runLen >= 5) penalty += 3 + (runLen - 5);
	}
	for (let c = 0; c < n; c++) {
		let runColor = grid[0][c];
		let runLen = 1;
		for (let r = 1; r < n; r++) {
			if (grid[r][c] === runColor) {
				runLen++;
			} else {
				if (runLen >= 5) penalty += 3 + (runLen - 5);
				runColor = grid[r][c];
				runLen = 1;
			}
		}
		if (runLen >= 5) penalty += 3 + (runLen - 5);
	}

	// Rule 2: 2x2 blocks
	for (let r = 0; r < n - 1; r++) {
		for (let c = 0; c < n - 1; c++) {
			const v = grid[r][c];
			if (v === grid[r][c + 1] && v === grid[r + 1][c] && v === grid[r + 1][c + 1]) {
				penalty += 3;
			}
		}
	}

	// Rule 4: dark module balance
	let dark = 0;
	for (let r = 0; r < n; r++) {
		for (let c = 0; c < n; c++) {
			if (grid[r][c]) dark++;
		}
	}
	const ratio = (dark * 100) / (n * n);
	penalty += Math.floor(Math.abs(ratio - 50) / 5) * 10;

	return penalty;
}

export function generateQrMatrix(text: string): QrMatrix {
	const bytes = new TextEncoder().encode(text);
	const version = selectVersion(bytes.length);
	const size = version * 4 + 17;
	const dataCodewords = encodeDataCodewords(bytes, version);
	const finalBytes = interleaveCodewords(dataCodewords, version);

	const baseModules: boolean[][] = Array.from({ length: size }, () =>
		new Array<boolean>(size).fill(false)
	);
	const isFunction: boolean[][] = Array.from({ length: size }, () =>
		new Array<boolean>(size).fill(false)
	);

	const setFunctionModule = (r: number, c: number, dark: boolean) => {
		if (r < 0 || r >= size || c < 0 || c >= size) return;
		baseModules[r][c] = dark;
		isFunction[r][c] = true;
	};

	const drawFinder = (top: number, left: number) => {
		for (let dr = -1; dr <= 7; dr++) {
			for (let dc = -1; dc <= 7; dc++) {
				const r = top + dr;
				const c = left + dc;
				if (r < 0 || r >= size || c < 0 || c >= size) continue;
				const inOuter = dr >= 0 && dr <= 6 && dc >= 0 && dc <= 6;
				const onBorder = dr === 0 || dr === 6 || dc === 0 || dc === 6;
				const inCenter = dr >= 2 && dr <= 4 && dc >= 2 && dc <= 4;
				setFunctionModule(r, c, inOuter && (onBorder || inCenter));
			}
		}
	};

	drawFinder(0, 0);
	drawFinder(0, size - 7);
	drawFinder(size - 7, 0);

	// Timing patterns
	for (let i = 8; i < size - 8; i++) {
		setFunctionModule(6, i, i % 2 === 0);
		setFunctionModule(i, 6, i % 2 === 0);
	}

	// Alignment patterns
	const centers = ALIGNMENT_PATTERNS[version];
	for (const r of centers) {
		for (const c of centers) {
			if (isFunction[r][c]) continue;
			for (let dr = -2; dr <= 2; dr++) {
				for (let dc = -2; dc <= 2; dc++) {
					const dist = Math.max(Math.abs(dr), Math.abs(dc));
					setFunctionModule(r + dr, c + dc, dist !== 1);
				}
			}
		}
	}

	// Reserve format info cells & dark module
	for (let i = 0; i <= 8; i++) {
		if (i !== 6) {
			setFunctionModule(8, i, false);
			setFunctionModule(i, 8, false);
		}
	}
	for (let i = size - 8; i < size; i++) {
		setFunctionModule(8, i, false);
		setFunctionModule(i, 8, false);
	}
	setFunctionModule(size - 8, 8, true);

	// Version info for versions >= 7
	if (version >= 7) {
		const vBits = VERSION_INFO_BITS[version];
		for (let i = 0; i < 18; i++) {
			const bit = ((vBits >>> i) & 1) === 1;
			const a = Math.floor(i / 3);
			const b = (i % 3) + size - 11;
			setFunctionModule(a, b, bit);
			setFunctionModule(b, a, bit);
		}
	}

	// Place data bits in upward/downward two-column zigzag
	let bitCursor = 0;
	const totalDataBits = finalBytes.length * 8;
	for (let right = size - 1; right >= 1; right -= 2) {
		if (right === 6) right = 5;
		const upward = ((right + 1) & 2) === 0;
		for (let step = 0; step < size; step++) {
			const r = upward ? size - 1 - step : step;
			for (let offset = 0; offset < 2; offset++) {
				const c = right - offset;
				if (isFunction[r][c]) continue;
				let dark = false;
				if (bitCursor < totalDataBits) {
					const byteVal = finalBytes[bitCursor >>> 3];
					dark = ((byteVal >>> (7 - (bitCursor & 7))) & 1) === 1;
					bitCursor++;
				}
				baseModules[r][c] = dark;
			}
		}
	}

	// Evaluate all 8 mask patterns and pick lowest penalty
	let bestModules = baseModules;
	let bestPenalty = Number.POSITIVE_INFINITY;

	for (let mask = 0; mask < 8; mask++) {
		const candidate = baseModules.map((row, r) =>
			row.map((val, c) => (isFunction[r][c] ? val : maskCondition(mask, r, c) ? !val : val))
		);

		const fmt = formatInfoBits(mask);
		for (let i = 0; i <= 5; i++) candidate[8][i] = ((fmt >>> i) & 1) === 1;
		candidate[8][7] = ((fmt >>> 6) & 1) === 1;
		candidate[8][8] = ((fmt >>> 7) & 1) === 1;
		candidate[7][8] = ((fmt >>> 8) & 1) === 1;
		for (let i = 9; i < 15; i++) candidate[14 - i][8] = ((fmt >>> i) & 1) === 1;

		for (let i = 0; i < 8; i++) candidate[size - 1 - i][8] = ((fmt >>> i) & 1) === 1;
		for (let i = 8; i < 15; i++) candidate[8][size - 15 + i] = ((fmt >>> i) & 1) === 1;
		candidate[size - 8][8] = true;

		const score = penaltyScore(candidate);
		if (score < bestPenalty) {
			bestPenalty = score;
			bestModules = candidate;
		}
	}

	return { version, size, modules: bestModules };
}

export function escapeWifiField(value: string): string {
	return value
		.replaceAll('\\', '\\\\')
		.replaceAll(';', '\\;')
		.replaceAll(',', '\\,')
		.replaceAll(':', '\\:')
		.replaceAll('"', '\\"');
}

export function buildWifiQrPayload(ssid: string, password: string): string {
	return `WIFI:T:WPA;S:${escapeWifiField(ssid)};P:${escapeWifiField(password)};;`;
}

export function renderQrSvgPath(
	matrix: QrMatrix,
	quietZone = 3
): { viewBoxSize: number; path: string } {
	const { size, modules } = matrix;
	const parts: string[] = [];
	for (let r = 0; r < size; r++) {
		for (let c = 0; c < size; c++) {
			if (modules[r][c]) {
				parts.push(`M${c + quietZone},${r + quietZone}h1v1h-1z`);
			}
		}
	}
	return {
		viewBoxSize: size + quietZone * 2,
		path: parts.join('')
	};
}
