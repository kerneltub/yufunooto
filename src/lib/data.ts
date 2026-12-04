import type { Locale } from '#lib/paraglide/runtime.js';
import type { MessageKey } from '#lib/i18n.svelte.ts';
import type { ResidencePhotoId } from '#lib/guide-images.js';

export const PROPERTY_NAME = 'Yufu no Oto (由布の音)';
export const PROPERTY_ADDRESS_EN = '1523-1 Yufuincho Kawaminami, Yufu, Oita 879-5103';
export const PROPERTY_ADDRESS_JA = '〒879-5103 大分県由布市湯布院町川南1523-1';
export const CANONICAL_ORIGIN = 'https://yufunooto-guide.pages.dev';

export const PROPERTY_MAP_SHARE_URL = 'https://maps.app.goo.gl/p81ptUzTcgAKQyRb6';
export const PARKING_MAP_SHARE_URL = 'https://maps.app.goo.gl/TjgjRaZGfYiNHhUC9';

export const PROPERTY_COORDS_EXACT = {
	lat: '33.2493226',
	lng: '131.3457305'
} as const;

export const PARKING_COORDS_EXACT = {
	lat: '33.2489292',
	lng: '131.3447304'
} as const;

export const PROPERTY_COORDS = {
	lat: Number(PROPERTY_COORDS_EXACT.lat),
	lng: Number(PROPERTY_COORDS_EXACT.lng)
} as const;

export const PARKING_COORDS = {
	lat: Number(PARKING_COORDS_EXACT.lat),
	lng: Number(PARKING_COORDS_EXACT.lng)
} as const;

export const STATION_COORDS = {
	lat: 33.262651,
	lng: 131.355104
} as const;

export const MINAMI_YUFU_STATION_COORDS = {
	lat: 33.2422,
	lng: 131.3335
} as const;

export const DEFAULT_CREDENTIALS = {
	accessPin: '9989',
	safePin: '9989',
	wifiSsid: 'rx600k-c68df3-1',
	wifiPassword: '419d01af4837a'
} as const;

export interface ResidenceCredentials {
	accessPin: string;
	safePin: string;
	wifiSsid: string;
	wifiPassword: string;
}

/**
 * Verified curved roadside walking polyline from the dedicated roadside parking bay
 * (33.2489292, 131.3447304) ~100m northeast to Yufu no Oto (33.2493226, 131.3457305).
 */
export const PARKING_TO_RESIDENCE_POLYLINE: ReadonlyArray<readonly [number, number]> = [
	[PARKING_COORDS.lat, PARKING_COORDS.lng],
	[33.24904, 131.34502],
	[33.24918, 131.34538],
	[PROPERTY_COORDS.lat, PROPERTY_COORDS.lng]
];

export type TopicFilterId =
	'all' | 'arrival' | 'key' | 'living' | 'kitchen' | 'bath' | 'laundry' | 'safe' | 'around';

export interface TopicFilterOption {
	id: TopicFilterId;
	labelKey: MessageKey;
	iconName:
		| 'LayoutGrid'
		| 'MapPinned'
		| 'KeyRound'
		| 'Sofa'
		| 'UtensilsCrossed'
		| 'Bath'
		| 'WashingMachine'
		| 'ShieldCheck'
		| 'Compass';
}

export const TOPIC_FILTERS: readonly TopicFilterOption[] = [
	{ id: 'all', labelKey: 'filter_all', iconName: 'LayoutGrid' },
	{ id: 'arrival', labelKey: 'filter_arrival', iconName: 'MapPinned' },
	{ id: 'key', labelKey: 'filter_key', iconName: 'KeyRound' },
	{ id: 'living', labelKey: 'filter_living', iconName: 'Sofa' },
	{ id: 'kitchen', labelKey: 'filter_kitchen', iconName: 'UtensilsCrossed' },
	{ id: 'bath', labelKey: 'filter_bath', iconName: 'Bath' },
	{ id: 'laundry', labelKey: 'filter_laundry', iconName: 'WashingMachine' },
	{ id: 'safe', labelKey: 'filter_safe', iconName: 'ShieldCheck' },
	{ id: 'around', labelKey: 'filter_around', iconName: 'Compass' }
] as const;

export interface ApplianceLabelEntry {
	jp: string;
	meaning: Record<Locale, string>;
	note: Record<Locale, string>;
}

export type GuideModuleId =
	| 'module-arrival'
	| 'module-living'
	| 'module-kitchen'
	| 'module-onsen'
	| 'module-laundry'
	| 'module-safe'
	| 'module-around';

export type ArrivalSubsection = 'approach' | 'postbox' | 'genkan';

export type InteractiveWidgetKind =
	| 'parking-map'
	| 'postbox-pin'
	| 'lighting-remote'
	| 'hot-water-sim'
	| 'waste-sorting'
	| 'safe-pin';

export interface GuideItem {
	slug: string;
	photoIndex: number;
	moduleId: GuideModuleId;
	subsection?: ArrivalSubsection;
	filterTopic: Exclude<TopicFilterId, 'all'>;
	fallbackNumberedPath: string;
	badgeKey: MessageKey;
	titleKey: MessageKey;
	descKey: MessageKey;
	eagerPriority?: boolean;
	tone?: 'default' | 'bath';
	interactiveWidget?: InteractiveWidgetKind;
	applianceLabels?: readonly ApplianceLabelEntry[];
	searchKeywords: readonly string[];
}

const PANASONIC_HK9812_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '全灯 (明るさアップ長押)',
		meaning: { en: 'Full Light', ja: '全灯', ko: '전체 점등', 'zh-CN': '全亮', 'zh-TW': '全亮' },
		note: {
			en: 'Yellow button for 100% brightness (hold for boost)',
			ja: '黄色ボタンで最大点灯（長押しで明るさアップ）',
			ko: '노란 버튼 최대 밝기(길게 누르면 밝기 업)',
			'zh-CN': '黄色按键最亮照明（长按增亮）',
			'zh-TW': '黃色按鍵最亮照明（長按增亮）'
		}
	},
	{
		jp: '普段',
		meaning: {
			en: 'Normal Preset',
			ja: '普段モード',
			ko: '평상시',
			'zh-CN': '日常亮度',
			'zh-TW': '日常亮度'
		},
		note: {
			en: 'Balanced everyday ceiling brightness',
			ja: '標準的な普段の明るさ',
			ko: '일상적인 표준 밝기',
			'zh-CN': '柔和均衡的日常亮度',
			'zh-TW': '柔和均衡的日常亮度'
		}
	},
	{
		jp: '常夜灯',
		meaning: {
			en: 'Night Light',
			ja: '常夜灯',
			ko: '취침등',
			'zh-CN': '小夜灯',
			'zh-TW': '小夜燈'
		},
		note: {
			en: 'Soft amber glow for nighttime',
			ja: '就寝時の柔らかな明かり',
			ko: '수면 시 은은한 취침등',
			'zh-CN': '夜间低眩光柔和照明',
			'zh-TW': '夜間低眩光柔和照明'
		}
	},
	{
		jp: '明るい ∧ / 暗い ∨',
		meaning: {
			en: 'Brighter / Dimmer',
			ja: '調光',
			ko: '밝게 / 어둡게',
			'zh-CN': '增亮 / 调暗',
			'zh-TW': '增亮 / 調暗'
		},
		note: {
			en: 'Step brightness up or down',
			ja: '明るさを段階的に調整',
			ko: '밝기를 단계별로 미세 조절',
			'zh-CN': '逐级调节亮度',
			'zh-TW': '逐級微調明暗'
		}
	},
	{
		jp: '消灯',
		meaning: { en: 'Off', ja: '消灯', ko: '소등', 'zh-CN': '关灯', 'zh-TW': '關燈' },
		note: {
			en: 'Keep wall master switch ON',
			ja: '横の壁スイッチは入のまま操作',
			ko: '옆 벽면 스위치는 켜 둔 상태 유지',
			'zh-CN': '请保持旁边墙面开关开启',
			'zh-TW': '請維持旁側牆面開關開啟'
		}
	}
];

const HITACHI_AC_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '暖房 (ピンク)',
		meaning: { en: 'Heating', ja: '暖房', ko: '난방', 'zh-CN': '制热', 'zh-TW': '暖氣' },
		note: {
			en: 'Warm air mode for cool Yufuin nights',
			ja: '寒い季節の暖房運転',
			ko: '추운 날씨 난방 모드',
			'zh-CN': '冬季制热模式',
			'zh-TW': '冬季暖氣模式'
		}
	},
	{
		jp: '冷房 (青)',
		meaning: { en: 'Cooling', ja: '冷房', ko: '냉방', 'zh-CN': '制冷', 'zh-TW': '冷氣' },
		note: {
			en: 'Cool air mode for summer stays',
			ja: '夏季の冷房運転',
			ko: '여름철 냉방 모드',
			'zh-CN': '夏季降温制冷',
			'zh-TW': '夏季降溫冷氣'
		}
	},
	{
		jp: 'eco これっきり (黄)',
		meaning: {
			en: 'Eco Auto',
			ja: 'エコ自動',
			ko: '에코 자동',
			'zh-CN': '节能自动',
			'zh-TW': '節能自動'
		},
		note: {
			en: 'Automatic comfort and energy balance',
			ja: '室内環境に合わせた省エネ自動運転',
			ko: '실내 환경 맞춤 절전 자동 운전',
			'zh-CN': '自动感知室温节能运行',
			'zh-TW': '自動感測室溫節能運轉'
		}
	},
	{
		jp: '除湿 (緑) · 停止',
		meaning: {
			en: 'Dehumidify / Stop',
			ja: '除湿・停止',
			ko: '제습 / 정지',
			'zh-CN': '除湿 / 停止',
			'zh-TW': '除濕 / 停止'
		},
		note: {
			en: 'Center white 停止 turns unit off',
			ja: '中央の白い「停止」で運転終了',
			ko: '중앙 흰색 정지 버튼으로 전원 끄기',
			'zh-CN': '中央白色“停止”键关闭空调',
			'zh-TW': '中央白色「停止」鍵關閉空調'
		}
	},
	{
		jp: '室温 ∧/∨ · 風速 · 上下/左右風向',
		meaning: {
			en: 'Temp / Fan / Vanes',
			ja: '温度・風速・風向',
			ko: '온도·풍속·풍향',
			'zh-CN': '室温/风速/风向',
			'zh-TW': '室溫/風速/風向'
		},
		note: {
			en: 'Adjust room target temp and airflow angle',
			ja: '室温や風量・風向きを調整',
			ko: '희망 온도 및 바람 방향 조절',
			'zh-CN': '调节目标室温与扫风角度',
			'zh-TW': '調整目標室溫與擺風方向'
		}
	}
];

const DAIKIN_AC_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: 'AI快適自動 (緑)',
		meaning: {
			en: 'AI Comfort Auto',
			ja: 'AI快適自動',
			ko: 'AI 쾌적 자동',
			'zh-CN': 'AI 舒适自动',
			'zh-TW': 'AI 舒適自動'
		},
		note: {
			en: 'Recommended one-tap auto climate control',
			ja: '迷ったらこのワンタッチ自動運転が便利です',
			ko: '원터치로 쾌적한 실내 자동 제어',
			'zh-CN': '推荐一键智能自动控温',
			'zh-TW': '推薦一鍵智慧自動控溫'
		}
	},
	{
		jp: '停止 (黄)',
		meaning: {
			en: 'Stop / Power Off',
			ja: '停止',
			ko: '정지',
			'zh-CN': '停止关机',
			'zh-TW': '停止關機'
		},
		note: {
			en: 'Yellow button directly below AI Auto',
			ja: 'AI自動のすぐ下にある黄色い停止ボタン',
			ko: 'AI 버튼 바로 아래 노란 정지 버튼',
			'zh-CN': 'AI 键正下方黄色停止键',
			'zh-TW': 'AI 鍵正下方黃色停止鍵'
		}
	},
	{
		jp: '冷房 / 暖房 / 除湿 / 加湿',
		meaning: {
			en: 'Cool / Heat / Dry / Humidify',
			ja: '冷房・暖房・除湿・加湿',
			ko: '냉방·난방·제습·가습',
			'zh-CN': '制冷/制热/除湿/加湿',
			'zh-TW': '冷氣/暖氣/除濕/加濕'
		},
		note: {
			en: 'Press 暖房 twice for 高温風 (high-temp warm air)',
			ja: '暖房2度押しで高温風に対応',
			ko: '난방 2회 누르면 고온풍 작동',
			'zh-CN': '连按两次暖房开启高温暖风',
			'zh-TW': '連按兩次暖房開啟高溫暖風'
		}
	},
	{
		jp: '温度 ∧/∨ · しつど ∧/∨ · 換気',
		meaning: {
			en: 'Temp / Humidity / Vent',
			ja: '温度・湿度・換気',
			ko: '온도·습도·환기',
			'zh-CN': '温度/湿度/换气',
			'zh-TW': '溫度/濕度/換氣'
		},
		note: {
			en: 'Fine-tune lounge comfort and fresh air intake',
			ja: '温度・湿度と換気機能を個別に調整',
			ko: '온도·습도 및 실내 환기 개별 조절',
			'zh-CN': '分别调节温度、湿度与换气',
			'zh-TW': '分別調整溫度、濕度與換氣'
		}
	}
];

const SHARP_HEATER_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '運転 入/切',
		meaning: {
			en: 'Power On / Off',
			ja: '運転 入/切',
			ko: '전원 켜기/끄기',
			'zh-CN': '电源开关',
			'zh-TW': '電源開關'
		},
		note: {
			en: 'Red-ring button on far right',
			ja: '右端の赤い枠ボタンで電源操作',
			ko: '오른쪽 끝 빨간 테두리 전원 버튼',
			'zh-CN': '最右侧红圈按键开关机',
			'zh-TW': '最右側紅圈按鍵開關機'
		}
	},
	{
		jp: '暖房 (強 / 弱 / エコ自動)',
		meaning: {
			en: 'Heating Mode',
			ja: '暖房切替',
			ko: '난방 (강/약/에코)',
			'zh-CN': '取暖档位',
			'zh-TW': '暖氣檔位'
		},
		note: {
			en: 'Cycles High, Low, and Eco Auto warmth',
			ja: '強・弱・エコ自動を順に切り替え',
			ko: '강풍·약풍·에코 자동 순환 선택',
			'zh-CN': '循环切换强、弱及节能自动',
			'zh-TW': '循環切換強、弱與節能自動'
		}
	},
	{
		jp: '加湿 (連続 / エコ自動 · 給水)',
		meaning: {
			en: 'Humidify & Refill Alert',
			ja: '加湿・給水ランプ',
			ko: '가습 및 급수 표시',
			'zh-CN': '加湿与加水提示',
			'zh-TW': '加濕與加水提示'
		},
		note: {
			en: 'Refill side tank with tap water when 給水 lights',
			ja: '「給水」点灯時はタンクに水道水を補充',
			ko: '급수(給水) 점등 시 물통에 수돗물 보충',
			'zh-CN': '“給水”灯亮时请给水箱补充自来水',
			'zh-TW': '「給水」燈亮時請為水箱補充自來水'
		}
	},
	{
		jp: '空気浄化 · 切/入タイマー',
		meaning: {
			en: 'Plasmacluster & Timers',
			ja: '空気浄化・タイマー',
			ko: '공기청정·타이머',
			'zh-CN': '空气净化与定时',
			'zh-TW': '空氣淨化與定時'
		},
		note: {
			en: 'Off timer 1–2h; On timer 6–8h',
			ja: '切タイマー（1・2時間）、入タイマー（6〜8時間）',
			ko: '꺼짐(1·2시간), 켜짐(6~8시간) 타이머',
			'zh-CN': '关机定时 1–2 小时，开机定时 6–8 小时',
			'zh-TW': '關機定時 1–2 小時，開機定時 6–8 小時'
		}
	}
];

const ORION_TV_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '電源 (赤)',
		meaning: { en: 'Power', ja: '電源', ko: '전원', 'zh-CN': '电源', 'zh-TW': '電源' },
		note: {
			en: 'Top-left red button',
			ja: '左上の赤いボタンで電源入・切',
			ko: '좌측 상단 빨간 전원 버튼',
			'zh-CN': '左上角红色电源键',
			'zh-TW': '左上角紅色電源鍵'
		}
	},
	{
		jp: '入力切換 · 地デジ / BS / CS',
		meaning: {
			en: 'Input & Broadcast Mode',
			ja: '入力切換・放送切替',
			ko: '외부입력·방송전환',
			'zh-CN': '信号源与电视制式',
			'zh-TW': '訊號源與電視模式'
		},
		note: {
			en: 'Switch between HDMI ports and Japanese TV',
			ja: 'HDMI外部入力と地上波・BSを切替',
			ko: 'HDMI 외부입력 및 지상파/BS 전환',
			'zh-CN': '切换 HDMI 外接设备与日本地面电视',
			'zh-TW': '切換 HDMI 外接裝置與日本地面電視'
		}
	},
	{
		jp: '音量 +/- · ミュート · チャンネル',
		meaning: {
			en: 'Volume, Mute & Channel',
			ja: '音量・消音・チャンネル',
			ko: '음량·음소거·채널',
			'zh-CN': '音量、静音与频道',
			'zh-TW': '音量、靜音與頻道'
		},
		note: {
			en: 'Keep volume modest after 21:00',
			ja: '21:00以降は控えめな音量でお願いします',
			ko: '21:00 이후에는 음량을 낮춰 주세요',
			'zh-CN': '21:00 后请调低电视音量',
			'zh-TW': '21:00 後請調低電視音量'
		}
	}
];

const NITTO_BREAKER_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '漏電ブレーカ GP38SN 30A (左盤)',
		meaning: {
			en: '30A Earth-Leakage Breaker',
			ja: '30A漏電ブレーカ',
			ko: '30A 누전차단기',
			'zh-CN': '30A 漏电断路器',
			'zh-TW': '30A 漏電斷路器'
		},
		note: {
			en: 'Red UP (入) = ON; Green DOWN (切) = OFF',
			ja: '赤が上（入）で通電、緑が下（切）で遮断',
			ko: '빨강 위(入)=켜짐, 초록 아래(切)=꺼짐',
			'zh-CN': '红色向上(入)通电，绿色向下(切)断开',
			'zh-TW': '紅色向上(入)通電，綠色向下(切)斷開'
		}
	},
	{
		jp: '6番 電子レンジ専用コンセント',
		meaning: {
			en: 'Dedicated Microwave Circuit',
			ja: '電子レンジ専用回路',
			ko: '전자레인지 전용 회로',
			'zh-CN': '微波炉专用支路',
			'zh-TW': '微波爐專用迴路'
		},
		note: {
			en: 'Avoid running microwave, kettle, and hair dryer simultaneously',
			ja: 'レンジ・ケトル・ドライヤー同時使用にご注意ください',
			ko: '전자레인지·포트·드라이기 동시 사용 시 주의',
			'zh-CN': '请避免同时开启微波炉、电水壶与吹风机',
			'zh-TW': '請避免同時開啟微波爐、快煮壺與吹風機'
		}
	},
	{
		jp: '40A アンペアブレーカ (右盤)',
		meaning: {
			en: '40A Main Ampere Limiter',
			ja: '40A契約ブレーカ',
			ko: '40A 메인 차단기',
			'zh-CN': '40A 主安培开关',
			'zh-TW': '40A 主安培開關'
		},
		note: {
			en: 'Reduce active appliances before flipping brown switch UP (入)',
			ja: '使用家電を減らしてから茶色レバーを上に戻してください',
			ko: '가전 사용을 줄인 뒤 갈색 레버를 위로(入) 올리세요',
			'zh-CN': '先关闭部分高功率电器再将棕色开关向上复位(入)',
			'zh-TW': '先關閉部分高耗電電器再將棕色開關向上扳回(入)'
		}
	}
];

const PALOMA_STOVE_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: 'ON 押し回し',
		meaning: {
			en: 'Push & Turn to Ignite',
			ja: '押しながら左へ回して点火',
			ko: '누르며 돌려 점화',
			'zh-CN': '按压逆时针点火',
			'zh-TW': '按壓逆時針點火'
		},
		note: {
			en: 'Hold briefly until burner flame stabilizes',
			ja: '火が安定するまで1〜2秒押したまま保持',
			ko: '불꽃이 안정될 때까지 1~2초 유지',
			'zh-CN': '点火后轻按 1–2 秒待火焰稳定',
			'zh-TW': '點火後輕壓 1–2 秒待火焰穩定'
		}
	},
	{
		jp: 'OFF (真上)',
		meaning: {
			en: 'Off Position',
			ja: '消火位置',
			ko: '소화(OFF)',
			'zh-CN': '关闭位置',
			'zh-TW': '關閉位置'
		},
		note: {
			en: 'Confirm both knobs click straight up after cooking',
			ja: '調理後は左右とも真上（OFF）に戻ったか確認',
			ko: '조리 후 양쪽 손잡이가 수직(OFF)인지 확인',
			'zh-CN': '烹饪完毕确认左右旋钮均回正至 OFF',
			'zh-TW': '烹調完畢確認左右旋鈕皆回正至 OFF'
		}
	}
];

const RANGE_HOOD_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '切 / 弱 / 強 / 照明',
		meaning: {
			en: 'Off / Low / High / Light',
			ja: '切・弱・強・照明',
			ko: '정지·약풍·강풍·조명',
			'zh-CN': '关 / 弱风 / 强风 / 照明',
			'zh-TW': '關 / 弱風 / 強風 / 照明'
		},
		note: {
			en: 'Four tactile buttons arranged left to right under hood',
			ja: 'フード下部に左から4つ並んだ押しボタンです',
			ko: '후드 하단 왼쪽부터 4개 버튼 배열',
			'zh-CN': '油烟机底部从左到右四枚按键',
			'zh-TW': '抽油煙機底部由左至右四枚按鍵'
		}
	}
];

const HAIER_MICROWAVE_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: 'スタート あたため',
		meaning: {
			en: 'Start / Quick Warm',
			ja: 'スタート・あたため',
			ko: '시작 / 데우기',
			'zh-CN': '启动 / 一键加热',
			'zh-TW': '啟動 / 一鍵加熱'
		},
		note: {
			en: 'One-tap automatic warming or start timer',
			ja: 'ワンプッシュ自動あたため・加熱開始',
			ko: '원터치 자동 데우기 또는 가열 시작',
			'zh-CN': '一键自动加热或启动定时',
			'zh-TW': '一鍵自動加熱或啟動定時'
		}
	},
	{
		jp: '× 取消',
		meaning: {
			en: 'Cancel / Stop',
			ja: '取消・停止',
			ko: '취소 / 정지',
			'zh-CN': '取消 / 停止',
			'zh-TW': '取消 / 停止'
		},
		note: {
			en: 'Stops heating or clears time entry',
			ja: '加熱の中断・時間クリア',
			ko: '가열 중단 및 시간 초기화',
			'zh-CN': '停止运行或清空定时',
			'zh-TW': '停止運轉或清除定時'
		}
	},
	{
		jp: '10分 / 1分 / 10秒 · レンジ強さ/解凍',
		meaning: {
			en: 'Time / Power & Defrost',
			ja: '時間・出力/解凍',
			ko: '시간·출력/해동',
			'zh-CN': '手动定时与火力/解冻',
			'zh-TW': '手動定時與火力/解凍'
		},
		note: {
			en: 'Set heating duration, wattage, or frozen food defrost',
			ja: '手動時間設定やW数・解凍モードの切替',
			ko: '수동 시간 및 출력·해동 모드 설정',
			'zh-CN': '设定加热时长、火力或解冻模式',
			'zh-TW': '設定加熱時長、火力或解凍模式'
		}
	},
	{
		jp: 'コンビニ / のみもの',
		meaning: {
			en: 'Bento / Drinks',
			ja: 'コンビニ弁当・のみもの',
			ko: '편의점 도시락·음료',
			'zh-CN': '便利店便当 / 饮品',
			'zh-TW': '超商便當 / 飲品'
		},
		note: {
			en: 'Convenience-store meal and beverage warming presets',
			ja: 'コンビニ弁当や飲み物向けの自動メニュー',
			ko: '편의점 도시락·음료 전용 자동 코스',
			'zh-CN': '便利店盒饭与饮品自动加热预设',
			'zh-TW': '超商便當與飲品自動加熱預設'
		}
	}
];

const PURPOSE_HOT_WATER_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '運転 入/切 (緑)',
		meaning: {
			en: 'Main Power On / Off',
			ja: '運転スイッチ',
			ko: '메인 전원 켜기/끄기',
			'zh-CN': '总电源开关',
			'zh-TW': '總電源開關'
		},
		note: {
			en: 'Must be lit for hot kitchen and bath water',
			ja: '点灯状態でキッチン・浴室へ給湯されます',
			ko: '켜져 있어야 주방·욕실에 온수가 공급됩니다',
			'zh-CN': '点亮状态下方可稳定供应厨房与浴室热水',
			'zh-TW': '亮起狀態下方可穩定供應廚房與浴室熱水'
		}
	},
	{
		jp: 'あつく (赤) / ぬるく (青)',
		meaning: {
			en: 'Hotter / Cooler',
			ja: '給湯温度上げ・下げ',
			ko: '뜨겁게 / 미지근하게',
			'zh-CN': '调热 / 调凉',
			'zh-TW': '調熱 / 調涼'
		},
		note: {
			en: '40–42°C direct; 50–60°C recommended if bath mixer feels cool',
			ja: '通常40〜42°C、混合水栓がぬるい時は50〜60°Cが目安',
			ko: '보통 40~42°C, 샤워가 미지근하면 50~60°C 권장',
			'zh-CN': '常规 40–42°C，混水偏凉时建议调至 50–60°C',
			'zh-TW': '常規 40–42°C，混水偏涼時建議調至 50–60°C'
		}
	},
	{
		jp: '湯量おしらせ / 湯量設定',
		meaning: {
			en: 'Tub Volume Alert & Set',
			ja: '湯量おしらせ・設定',
			ko: '수위 알림 및 설정',
			'zh-CN': '水量提醒与设定',
			'zh-TW': '水量提醒與設定'
		},
		note: {
			en: 'Alerts when set bath fill volume is reached',
			ja: '設定した湯量に達するとお知らせします',
			ko: '설정한 욕조 물량 도달 시 알림',
			'zh-CN': '达到设定放水量时发出提示音',
			'zh-TW': '達到設定放水量時發出提示音'
		}
	}
];

const TOTO_MIXER_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: 'シャワー (上)',
		meaning: {
			en: 'Shower Head (Up)',
			ja: 'シャワー（上向き）',
			ko: '샤워기 (위로)',
			'zh-CN': '花洒（向上）',
			'zh-TW': '蓮蓬頭（向上）'
		},
		note: {
			en: 'Rotate front diverter handle upward for handheld shower',
			ja: '中央レバーを上に回すとシャワーが出ます',
			ko: '중앙 레버를 위로 돌리면 샤워기 출력',
			'zh-CN': '前方切换杆向上旋转开启手持花洒',
			'zh-TW': '前方切換桿向上旋轉開啟手持蓮蓬頭'
		}
	},
	{
		jp: 'スパウト (下)',
		meaning: {
			en: 'Tub Spout (Down)',
			ja: 'スパウト（下向き）',
			ko: '욕조 토수구 (아래로)',
			'zh-CN': '浴缸出水口（向下）',
			'zh-TW': '浴缸出水口（向下）'
		},
		note: {
			en: 'Always return lever to Spout before shutting off water',
			ja: '使用後は必ずスパウト側に向けて止水してください',
			ko: '사용 후 반드시 스파우트 쪽으로 돌려 잠그세요',
			'zh-CN': '用毕务必转回出水口再关闭左右龙头',
			'zh-TW': '用畢務必轉回出水口再關閉左右龍頭'
		}
	},
	{
		jp: '左：湯 / 右：水',
		meaning: {
			en: 'Left Hot / Right Cold',
			ja: '左お湯・右水',
			ko: '왼쪽 온수 / 오른쪽 냉수',
			'zh-CN': '左热 / 右冷',
			'zh-TW': '左熱 / 右冷'
		},
		note: {
			en: 'Do not touch hot left supply pipe (scald hazard)',
			ja: '左側の金属配管は高温になるため触れないでください',
			ko: '화상 위험이 있으니 왼쪽 금속 온수관 접촉 주의',
			'zh-CN': '左侧热水金属管道高温易烫伤，请勿触碰',
			'zh-TW': '左側熱水金屬管道高溫易燙傷，請勿碰觸'
		}
	}
];

const AQUA_WASHER_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '電源 切/入 (オートオフ)',
		meaning: {
			en: 'Power On / Off',
			ja: '電源 切/入',
			ko: '전원 켜기/끄기',
			'zh-CN': '电源开关',
			'zh-TW': '電源開關'
		},
		note: {
			en: 'Far-right button; auto-powers off when cycle finishes',
			ja: '右端ボタン（終了後は自動電源オフ）',
			ko: '오른쪽 끝 버튼(종료 후 자동 꺼짐)',
			'zh-CN': '最右侧按键，洗完自动断电',
			'zh-TW': '最右側按鍵，洗畢自動斷電'
		}
	},
	{
		jp: 'スタート / 一時停止 (ロック解除)',
		meaning: {
			en: 'Start / Pause / Unlock',
			ja: 'スタート・一時停止',
			ko: '시작 / 일시정지',
			'zh-CN': '启动 / 暂停 / 解锁',
			'zh-TW': '開始 / 暫停 / 解鎖'
		},
		note: {
			en: 'Close clear glass lid firmly before starting',
			ja: '透明ガラス蓋を閉めてから押してください',
			ko: '유리 뚜껑을 닫은 후 시작을 눌러 주세요',
			'zh-CN': '合紧玻璃上盖后再按下启动键',
			'zh-TW': '蓋妥玻璃上蓋後再按下開始鍵'
		}
	},
	{
		jp: 'コース (標準 / おいそぎ / やさしく / 毛布 / おしゃれ着)',
		meaning: {
			en: 'Wash Courses',
			ja: 'コース選択',
			ko: '코스 (표준/급속/섬세/이불)',
			'zh-CN': '洗涤程序（标准/快洗/轻柔/毛毯）',
			'zh-TW': '洗滌行程（標準/快洗/輕柔/毛毯）'
		},
		note: {
			en: 'Standard (標準) handles everyday laundry automatically',
			ja: '通常の衣類は「標準」コースがおすすめです',
			ko: '일반 빨래는 표준(標準) 코스 권장',
			'zh-CN': '日常衣物直接选择“標準”即可',
			'zh-TW': '日常衣物直接選擇「標準」即可'
		}
	},
	{
		jp: '水量 · 選ぶ/設定 (洗い/すすぎ/脱水/風乾燥)',
		meaning: {
			en: 'Water Level & Custom Cycle',
			ja: '水量・お好み設定',
			ko: '수위 및 세부 설정(풍건조)',
			'zh-CN': '水位与自定义（含风干 3kg）',
			'zh-TW': '水位與自訂行程（含風乾 3kg）'
		},
		note: {
			en: 'Auto water level (15L–55L) + Air Dry up to 3.0kg',
			ja: 'おまかせ無段水位（15〜55L）、風乾燥3.0kg対応',
			ko: '자동 수위(15~55L) 및 바람 건조 3.0kg 지원',
			'zh-CN': '支持自动水位(15–55L)及 3.0kg 风干辅助',
			'zh-TW': '支援自動水位(15–55L)與 3.0kg 風乾輔助'
		}
	}
];

const TOTO_WASHLET_LABELS: readonly ApplianceLabelEntry[] = [
	{
		jp: '止 (オレンジ)',
		meaning: { en: 'Stop', ja: '止（停止）', ko: '정지', 'zh-CN': '停止', 'zh-TW': '停止' },
		note: {
			en: 'Stops spray immediately',
			ja: '洗浄をすぐ停止します',
			ko: '세정 즉시 정지',
			'zh-CN': '立即停止冲洗水流',
			'zh-TW': '立即停止沖洗水流'
		}
	},
	{
		jp: 'おしり / やわらか / ビデ (ムーブ入/切)',
		meaning: {
			en: 'Rear / Soft / Bidet',
			ja: 'おしり・やわらか・ビデ',
			ko: '세정 / 부드러운 세정 / 비데',
			'zh-CN': '臀洗 / 轻柔洗 / 妇洗',
			'zh-TW': '臀洗 / 輕柔洗 / 女性洗淨'
		},
		note: {
			en: 'Press again while spraying to toggle oscillating movement',
			ja: '洗浄中にもう一度押すとムーブ洗浄に切替',
			ko: '세정 중 한 번 더 누르면 무브 세정 전환',
			'zh-CN': '冲洗时再按一次可开关往复移动清洗',
			'zh-TW': '沖洗時再按一次可開關往返移動洗淨'
		}
	},
	{
		jp: '水勢 −/+ · 位置 ◀/▶',
		meaning: {
			en: 'Pressure & Wand Position',
			ja: '水勢・ノズル位置',
			ko: '수압 및 노즐 위치',
			'zh-CN': '水压与喷嘴位置',
			'zh-TW': '水壓與噴嘴位置'
		},
		note: {
			en: 'Adjust spray strength and front/back wand position',
			ja: '水の強さとノズル前後位置を微調整',
			ko: '수압 세기와 노즐 앞뒤 위치 조절',
			'zh-CN': '调节水压大小及喷嘴前后位置',
			'zh-TW': '調整水壓強弱與噴嘴前後位置'
		}
	},
	{
		jp: 'パワー脱臭 · ノズルきれい · 温度設定',
		meaning: {
			en: 'Deodorize / Nozzle Clean / Temp',
			ja: '脱臭・ノズル洗浄・温度',
			ko: '파워 탈취·노즐 세정·온도',
			'zh-CN': '强力除臭 / 喷嘴自洁 / 温度',
			'zh-TW': '強力除臭 / 噴嘴清潔 / 溫度'
		},
		note: {
			en: 'Controls deodorizer, wand rinse, water and seat heat',
			ja: '脱臭・ノズル洗浄・温水および便座温度を設定',
			ko: '탈취·노즐 세정·온수 및 변좌 온도 조절',
			'zh-CN': '控制强力除臭、喷嘴洁净及水温座温',
			'zh-TW': '控制強力除臭、噴嘴潔淨與水溫座溫'
		}
	}
];

export const GUIDE_ITEMS: readonly GuideItem[] = [
	// PART I — Subsection A: Exterior, Forested Road, Dedicated Parking & Porch (1..4)
	{
		slug: 'arrival-exterior',
		photoIndex: 1,
		moduleId: 'module-arrival',
		subsection: 'approach',
		filterTopic: 'arrival',
		fallbackNumberedPath: '/images/1.webp',
		badgeKey: 'item_arrival_exterior_badge',
		titleKey: 'item_arrival_exterior_title',
		descKey: 'item_arrival_exterior_desc',
		eagerPriority: true,
		searchKeywords: [
			'exterior',
			'cottage',
			'bamboo',
			'orange door',
			'yufu no oto',
			'由布の音',
			'外観'
		]
	},
	{
		slug: 'route-parking-road',
		photoIndex: 2,
		moduleId: 'module-arrival',
		subsection: 'approach',
		filterTopic: 'arrival',
		fallbackNumberedPath: '/images/2.webp',
		badgeKey: 'item_route_parking_road_badge',
		titleKey: 'item_route_parking_road_title',
		descKey: 'item_route_parking_road_desc',
		eagerPriority: true,
		searchKeywords: ['road', 'approach', 'yellow line', 'parking', '100m', '道路', '駐車場']
	},
	{
		slug: 'parking-space',
		photoIndex: 3,
		moduleId: 'module-arrival',
		subsection: 'approach',
		filterTopic: 'arrival',
		fallbackNumberedPath: '/images/3.webp',
		badgeKey: 'item_parking_space_badge',
		titleKey: 'item_parking_space_title',
		descKey: 'item_parking_space_desc',
		interactiveWidget: 'parking-map',
		searchKeywords: ['parking', 'car', 'bay', 'roadside', 'free', '駐車', '주차', '停车']
	},
	{
		slug: 'entry-front-porch',
		photoIndex: 4,
		moduleId: 'module-arrival',
		subsection: 'approach',
		filterTopic: 'arrival',
		fallbackNumberedPath: '/images/4.webp',
		badgeKey: 'item_entry_front_porch_badge',
		titleKey: 'item_entry_front_porch_title',
		descKey: 'item_entry_front_porch_desc',
		searchKeywords: ['porch', 'front door', 'nameplate', 'signboard', 'railing', '玄関', '表札']
	},

	// PART I — Subsection B: Postbox & Blue Rotary Key Lockbox (5..7)
	{
		slug: 'entry-postbox',
		photoIndex: 5,
		moduleId: 'module-arrival',
		subsection: 'postbox',
		filterTopic: 'key',
		fallbackNumberedPath: '/images/5.webp',
		badgeKey: 'item_entry_postbox_badge',
		titleKey: 'item_entry_postbox_title',
		descKey: 'item_entry_postbox_desc',
		searchKeywords: ['postbox', 'mailbox', 'white', 'key', 'ポスト', '우편함', '信箱']
	},
	{
		slug: 'entry-lockbox-dial',
		photoIndex: 6,
		moduleId: 'module-arrival',
		subsection: 'postbox',
		filterTopic: 'key',
		fallbackNumberedPath: '/images/6.webp',
		badgeKey: 'item_entry_lockbox_dial_badge',
		titleKey: 'item_entry_lockbox_dial_title',
		descKey: 'item_entry_lockbox_dial_desc',
		interactiveWidget: 'postbox-pin',
		searchKeywords: [
			'lockbox',
			'blue',
			'dial',
			'pin',
			'code',
			'unlock',
			'キーボックス',
			'暗証番号',
			'비밀번호',
			'密码'
		]
	},
	{
		slug: 'entry-key-release',
		photoIndex: 7,
		moduleId: 'module-arrival',
		subsection: 'postbox',
		filterTopic: 'key',
		fallbackNumberedPath: '/images/7.webp',
		badgeKey: 'item_entry_key_release_badge',
		titleKey: 'item_entry_key_release_title',
		descKey: 'item_entry_key_release_desc',
		searchKeywords: ['key', 'retrieve', 'front door', 'checkout', '鍵', '열쇠', '钥匙']
	},

	// PART I — Subsection C: Genkan Threshold (8)
	{
		slug: 'entry-genkan',
		photoIndex: 8,
		moduleId: 'module-arrival',
		subsection: 'genkan',
		filterTopic: 'key',
		fallbackNumberedPath: '/images/8.webp',
		badgeKey: 'item_entry_genkan_badge',
		titleKey: 'item_entry_genkan_title',
		descKey: 'item_entry_genkan_desc',
		searchKeywords: [
			'genkan',
			'shoes',
			'slippers',
			'hallway',
			'noren',
			'玄関',
			'スリッパ',
			'현관',
			'玄关'
		]
	},

	// PART II — Module 2: Sitting Room, Lighting, Climate & Electrical Breakers (31, 18, 19, 20, 23, 21, 17)
	{
		slug: 'living-dining-lounge',
		photoIndex: 31,
		moduleId: 'module-living',
		filterTopic: 'living',
		fallbackNumberedPath: '/images/31.webp',
		badgeKey: 'item_living_dining_lounge_badge',
		titleKey: 'item_living_dining_lounge_title',
		descKey: 'item_living_dining_lounge_desc',
		searchKeywords: [
			'living',
			'dining',
			'kotatsu',
			'lounge',
			'table',
			'orion',
			'リビング',
			'こたつ'
		]
	},
	{
		slug: 'living-lighting-remote',
		photoIndex: 18,
		moduleId: 'module-living',
		filterTopic: 'living',
		fallbackNumberedPath: '/images/18.webp',
		badgeKey: 'item_living_lighting_remote_badge',
		titleKey: 'item_living_lighting_remote_title',
		descKey: 'item_living_lighting_remote_desc',
		interactiveWidget: 'lighting-remote',
		applianceLabels: PANASONIC_HK9812_LABELS,
		searchKeywords: [
			'panasonic',
			'hk9812',
			'light',
			'ceiling',
			'remote',
			'switch',
			'全灯',
			'普段',
			'常夜灯',
			'照明'
		]
	},
	{
		slug: 'living-ac-hitachi',
		photoIndex: 19,
		moduleId: 'module-living',
		filterTopic: 'living',
		fallbackNumberedPath: '/images/19.webp',
		badgeKey: 'item_living_ac_hitachi_badge',
		titleKey: 'item_living_ac_hitachi_title',
		descKey: 'item_living_ac_hitachi_desc',
		applianceLabels: HITACHI_AC_LABELS,
		searchKeywords: [
			'hitachi',
			'ac',
			'air conditioner',
			'bedroom',
			'heating',
			'cooling',
			'日立',
			'エアコン',
			'暖房',
			'冷房'
		]
	},
	{
		slug: 'living-ac-daikin',
		photoIndex: 20,
		moduleId: 'module-living',
		filterTopic: 'living',
		fallbackNumberedPath: '/images/20.webp',
		badgeKey: 'item_living_ac_daikin_badge',
		titleKey: 'item_living_ac_daikin_title',
		descKey: 'item_living_ac_daikin_desc',
		applianceLabels: DAIKIN_AC_LABELS,
		searchKeywords: [
			'daikin',
			'ac',
			'air conditioner',
			'ai',
			'humidify',
			'heating',
			'cooling',
			'ダイキン',
			'AI快適自動',
			'エアコン'
		]
	},
	{
		slug: 'living-sharp-heater',
		photoIndex: 23,
		moduleId: 'module-living',
		filterTopic: 'living',
		fallbackNumberedPath: '/images/23.webp',
		badgeKey: 'item_living_sharp_heater_badge',
		titleKey: 'item_living_sharp_heater_title',
		descKey: 'item_living_sharp_heater_desc',
		applianceLabels: SHARP_HEATER_LABELS,
		searchKeywords: [
			'sharp',
			'heater',
			'humidifier',
			'plasmacluster',
			'winter',
			'シャープ',
			'加湿',
			'暖房',
			'給水'
		]
	},
	{
		slug: 'living-tv-remote',
		photoIndex: 21,
		moduleId: 'module-living',
		filterTopic: 'living',
		fallbackNumberedPath: '/images/21.webp',
		badgeKey: 'item_living_tv_remote_badge',
		titleKey: 'item_living_tv_remote_title',
		descKey: 'item_living_tv_remote_desc',
		applianceLabels: ORION_TV_LABELS,
		searchKeywords: [
			'tv',
			'orion',
			'lc-012',
			'television',
			'remote',
			'hdmi',
			'テレビ',
			'電源',
			'入力切換'
		]
	},
	{
		slug: 'electrical-breaker',
		photoIndex: 17,
		moduleId: 'module-living',
		filterTopic: 'living',
		fallbackNumberedPath: '/images/17.webp',
		badgeKey: 'item_electrical_breaker_badge',
		titleKey: 'item_electrical_breaker_title',
		descKey: 'item_electrical_breaker_desc',
		applianceLabels: NITTO_BREAKER_LABELS,
		searchKeywords: [
			'breaker',
			'nitto',
			'gp38sn',
			'30a',
			'40a',
			'power',
			'trip',
			'分電盤',
			'ブレーカー',
			'차단기',
			'配电箱'
		]
	},

	// PART II — Module 3: Culinary, Kitchen, PURPOSE Hot Water & Waste (24, 25, 26, 27, 28, 29, 22, 30)
	{
		slug: 'kitchen-overview',
		photoIndex: 24,
		moduleId: 'module-kitchen',
		filterTopic: 'kitchen',
		fallbackNumberedPath: '/images/24.webp',
		badgeKey: 'item_kitchen_overview_badge',
		titleKey: 'item_kitchen_overview_title',
		descKey: 'item_kitchen_overview_desc',
		searchKeywords: ['kitchen', 'sink', 'counter', 'kettle', 'dretec', 'キッチン', '주방', '厨房']
	},
	{
		slug: 'kitchen-tableware',
		photoIndex: 25,
		moduleId: 'module-kitchen',
		filterTopic: 'kitchen',
		fallbackNumberedPath: '/images/25.webp',
		badgeKey: 'item_kitchen_tableware_badge',
		titleKey: 'item_kitchen_tableware_title',
		descKey: 'item_kitchen_tableware_desc',
		searchKeywords: [
			'tableware',
			'dishes',
			'plates',
			'teapot',
			'mugs',
			'glasses',
			'seasonings',
			'食器',
			'急須',
			'餐具'
		]
	},
	{
		slug: 'kitchen-gas-stove',
		photoIndex: 26,
		moduleId: 'module-kitchen',
		filterTopic: 'kitchen',
		fallbackNumberedPath: '/images/26.webp',
		badgeKey: 'item_kitchen_gas_stove_badge',
		titleKey: 'item_kitchen_gas_stove_title',
		descKey: 'item_kitchen_gas_stove_desc',
		applianceLabels: PALOMA_STOVE_LABELS,
		searchKeywords: [
			'stove',
			'paloma',
			'pa-29b',
			'gas',
			'burner',
			'cook',
			'コンロ',
			'パロマ',
			'押し回し',
			'燃气灶'
		]
	},
	{
		slug: 'kitchen-range-hood',
		photoIndex: 27,
		moduleId: 'module-kitchen',
		filterTopic: 'kitchen',
		fallbackNumberedPath: '/images/27.webp',
		badgeKey: 'item_kitchen_range_hood_badge',
		titleKey: 'item_kitchen_range_hood_title',
		descKey: 'item_kitchen_range_hood_desc',
		applianceLabels: RANGE_HOOD_LABELS,
		searchKeywords: [
			'range hood',
			'exhaust',
			'vent',
			'fan',
			'kitchen light',
			'レンジフード',
			'換気扇',
			'抽油烟机'
		]
	},
	{
		slug: 'kitchen-microwave',
		photoIndex: 28,
		moduleId: 'module-kitchen',
		filterTopic: 'kitchen',
		fallbackNumberedPath: '/images/28.webp',
		badgeKey: 'item_kitchen_microwave_badge',
		titleKey: 'item_kitchen_microwave_title',
		descKey: 'item_kitchen_microwave_desc',
		applianceLabels: HAIER_MICROWAVE_LABELS,
		searchKeywords: [
			'microwave',
			'haier',
			'kettle',
			'warm',
			'defrost',
			'電子レンジ',
			'あたため',
			'微波炉'
		]
	},
	{
		slug: 'kitchen-refrigerator',
		photoIndex: 29,
		moduleId: 'module-kitchen',
		filterTopic: 'kitchen',
		fallbackNumberedPath: '/images/29.webp',
		badgeKey: 'item_kitchen_refrigerator_badge',
		titleKey: 'item_kitchen_refrigerator_title',
		descKey: 'item_kitchen_refrigerator_desc',
		searchKeywords: ['refrigerator', 'fridge', 'freezer', 'haier', '冷蔵庫', '냉장고', '冰箱']
	},
	{
		slug: 'kitchen-hot-water-panel',
		photoIndex: 22,
		moduleId: 'module-kitchen',
		filterTopic: 'kitchen',
		fallbackNumberedPath: '/images/22.webp',
		badgeKey: 'item_kitchen_hot_water_panel_badge',
		titleKey: 'item_kitchen_hot_water_panel_title',
		descKey: 'item_kitchen_hot_water_panel_desc',
		interactiveWidget: 'hot-water-sim',
		applianceLabels: PURPOSE_HOT_WATER_LABELS,
		searchKeywords: [
			'hot water',
			'purpose',
			'mc-100',
			'panel',
			'temperature',
			'給湯',
			'あつく',
			'ぬるく',
			'온수',
			'热水'
		]
	},
	{
		slug: 'kitchen-waste-sorting',
		photoIndex: 30,
		moduleId: 'module-kitchen',
		filterTopic: 'kitchen',
		fallbackNumberedPath: '/images/30.webp',
		badgeKey: 'item_kitchen_waste_sorting_badge',
		titleKey: 'item_kitchen_waste_sorting_title',
		descKey: 'item_kitchen_waste_sorting_desc',
		interactiveWidget: 'waste-sorting',
		searchKeywords: [
			'waste',
			'trash',
			'garbage',
			'recycling',
			'plastic',
			'combustible',
			'pet',
			'45l',
			'ゴミ',
			'可燃ゴミ',
			'분리수거',
			'垃圾'
		]
	},

	// PART II — Module 4: Bath & Bathroom Systems (11, 12, 13, 14)
	{
		slug: 'bath-light-exhaust',
		photoIndex: 11,
		moduleId: 'module-onsen',
		filterTopic: 'bath',
		fallbackNumberedPath: '/images/11.webp',
		badgeKey: 'item_bath_light_exhaust_badge',
		titleKey: 'item_bath_light_exhaust_title',
		descKey: 'item_bath_light_exhaust_desc',
		tone: 'bath',
		searchKeywords: [
			'bath',
			'light',
			'exhaust',
			'fan',
			'0.5a',
			'switch',
			'浴室',
			'換気扇',
			'환풍기'
		]
	},
	{
		slug: 'bath-door-latch',
		photoIndex: 12,
		moduleId: 'module-onsen',
		filterTopic: 'bath',
		fallbackNumberedPath: '/images/12.webp',
		badgeKey: 'item_bath_door_latch_badge',
		titleKey: 'item_bath_door_latch_title',
		descKey: 'item_bath_door_latch_desc',
		tone: 'bath',
		searchKeywords: ['bath', 'door', 'lock', 'latch', 'slide', '閉', '開', '施錠']
	},
	{
		slug: 'bath-tub-amenities',
		photoIndex: 13,
		moduleId: 'module-onsen',
		filterTopic: 'bath',
		fallbackNumberedPath: '/images/13.webp',
		badgeKey: 'item_bath_tub_amenities_badge',
		titleKey: 'item_bath_tub_amenities_title',
		descKey: 'item_bath_tub_amenities_desc',
		tone: 'bath',
		searchKeywords: [
			'bath',
			'bathtub',
			'soaking',
			'shampoo',
			'body soap',
			'conditioner',
			'plug',
			'浴槽',
			'お風呂',
			'욕실'
		]
	},
	{
		slug: 'bath-toto-mixer',
		photoIndex: 14,
		moduleId: 'module-onsen',
		filterTopic: 'bath',
		fallbackNumberedPath: '/images/14.webp',
		badgeKey: 'item_bath_toto_mixer_badge',
		titleKey: 'item_bath_toto_mixer_title',
		descKey: 'item_bath_toto_mixer_desc',
		tone: 'bath',
		applianceLabels: TOTO_MIXER_LABELS,
		searchKeywords: [
			'toto',
			'faucet',
			'shower',
			'spout',
			'mixer',
			'diverter',
			'シャワー',
			'スパウト',
			'水栓',
			'샤워기',
			'花洒'
		]
	},

	// PART II — Module 5: Laundry, Washroom & TOTO Washlet Bidet (9, 10, 15, 16)
	{
		slug: 'washroom-noren-entry',
		photoIndex: 9,
		moduleId: 'module-laundry',
		filterTopic: 'laundry',
		fallbackNumberedPath: '/images/9.webp',
		badgeKey: 'item_washroom_noren_entry_badge',
		titleKey: 'item_washroom_noren_entry_title',
		descKey: 'item_washroom_noren_entry_desc',
		searchKeywords: ['washroom', 'noren', 'curtain', 'switch', 'laundry', '暖簾', '洗面']
	},
	{
		slug: 'washroom-vanity-washer',
		photoIndex: 10,
		moduleId: 'module-laundry',
		filterTopic: 'laundry',
		fallbackNumberedPath: '/images/10.webp',
		badgeKey: 'item_washroom_vanity_washer_badge',
		titleKey: 'item_washroom_vanity_washer_title',
		descKey: 'item_washroom_vanity_washer_desc',
		applianceLabels: AQUA_WASHER_LABELS,
		searchKeywords: [
			'aqua',
			'7.0kg',
			'washer',
			'washing machine',
			'laundry',
			'vanity',
			'hair dryer',
			'洗濯機',
			'洗面台',
			'세탁기',
			'洗衣机'
		]
	},
	{
		slug: 'restroom-toto-overview',
		photoIndex: 15,
		moduleId: 'module-laundry',
		filterTopic: 'laundry',
		fallbackNumberedPath: '/images/15.webp',
		badgeKey: 'item_restroom_toto_overview_badge',
		titleKey: 'item_restroom_toto_overview_title',
		descKey: 'item_restroom_toto_overview_desc',
		searchKeywords: [
			'toilet',
			'restroom',
			'toto',
			'flush',
			'handwash',
			'トイレ',
			'화장실',
			'卫生间'
		]
	},
	{
		slug: 'restroom-bidet-controls',
		photoIndex: 16,
		moduleId: 'module-laundry',
		filterTopic: 'laundry',
		fallbackNumberedPath: '/images/16.webp',
		badgeKey: 'item_restroom_bidet_controls_badge',
		titleKey: 'item_restroom_bidet_controls_title',
		descKey: 'item_restroom_bidet_controls_desc',
		applianceLabels: TOTO_WASHLET_LABELS,
		searchKeywords: [
			'bidet',
			'washlet',
			'toto',
			'toilet',
			'heated seat',
			'おしり',
			'やわらか',
			'ビデ',
			'止',
			'비데',
			'马桶'
		]
	},

	// PART II — Module 6: Security Safe & NTT Wi-Fi Router Corner (32)
	{
		slug: 'security-safe',
		photoIndex: 32,
		moduleId: 'module-safe',
		filterTopic: 'safe',
		fallbackNumberedPath: '/images/32.webp',
		badgeKey: 'item_security_safe_badge',
		titleKey: 'item_security_safe_title',
		descKey: 'item_security_safe_desc',
		interactiveWidget: 'safe-pin',
		searchKeywords: [
			'safe',
			'security',
			'valuables',
			'passport',
			'pin',
			'wifi',
			'router',
			'ntt',
			'rx600k',
			'金庫',
			'ルーター',
			'금고',
			'保险箱'
		]
	}
] as const;

export interface ResidencePhoto {
	id: ResidencePhotoId;
	badgeKey: MessageKey;
	titleKey: MessageKey;
	descKey: MessageKey;
	tone?: 'default' | 'bath';
}

export const RESIDENCE_GALLERY: readonly ResidencePhoto[] = [
	{
		id: 'signboard',
		badgeKey: 'gallery_signboard_badge',
		titleKey: 'gallery_signboard_title',
		descKey: 'gallery_signboard_desc'
	},
	{
		id: 'living',
		badgeKey: 'gallery_living_badge',
		titleKey: 'gallery_living_title',
		descKey: 'gallery_living_desc'
	},
	{
		id: 'kotatsu',
		badgeKey: 'gallery_kotatsu_badge',
		titleKey: 'gallery_kotatsu_title',
		descKey: 'gallery_kotatsu_desc'
	},
	{
		id: 'bedroom-sage',
		badgeKey: 'gallery_bedroom_sage_badge',
		titleKey: 'gallery_bedroom_sage_title',
		descKey: 'gallery_bedroom_sage_desc'
	},
	{
		id: 'bedroom-floral',
		badgeKey: 'gallery_bedroom_floral_badge',
		titleKey: 'gallery_bedroom_floral_title',
		descKey: 'gallery_bedroom_floral_desc'
	},
	{
		id: 'bedroom-alcove',
		badgeKey: 'gallery_bedroom_alcove_badge',
		titleKey: 'gallery_bedroom_alcove_title',
		descKey: 'gallery_bedroom_alcove_desc'
	},
	{
		id: 'mountain-view',
		badgeKey: 'gallery_mountain_view_badge',
		titleKey: 'gallery_mountain_view_title',
		descKey: 'gallery_mountain_view_desc'
	},
	{
		id: 'garden',
		badgeKey: 'gallery_garden_badge',
		titleKey: 'gallery_garden_title',
		descKey: 'gallery_garden_desc'
	},
	{
		id: 'veranda',
		badgeKey: 'gallery_veranda_badge',
		titleKey: 'gallery_veranda_title',
		descKey: 'gallery_veranda_desc'
	}
] as const;

export interface DestinationEntry {
	id: string;
	nameKey: MessageKey;
	timeKey: MessageKey;
	descKey: MessageKey;
	destination: string;
	travelMode: 'walking' | 'driving';
}

export const YUFUIN_DESTINATIONS: readonly DestinationEntry[] = [
	{
		id: 'minamiyufu',
		nameKey: 'dest_minamiyufu_name',
		timeKey: 'dest_minamiyufu_time',
		descKey: 'dest_minamiyufu_desc',
		destination: '33.2422,131.3335',
		travelMode: 'driving'
	},
	{
		id: 'station',
		nameKey: 'dest_station_name',
		timeKey: 'dest_station_time',
		descKey: 'dest_station_desc',
		destination: '33.262651,131.355104',
		travelMode: 'driving'
	},
	{
		id: 'yunotsubo',
		nameKey: 'dest_yunotsubo_name',
		timeKey: 'dest_yunotsubo_time',
		descKey: 'dest_yunotsubo_desc',
		destination: '湯の坪街道, Yufu, Oita',
		travelMode: 'driving'
	},
	{
		id: 'ic',
		nameKey: 'dest_ic_name',
		timeKey: 'dest_ic_time',
		descKey: 'dest_ic_desc',
		destination: '33.258892,131.330629',
		travelMode: 'driving'
	},
	{
		id: 'kinrin',
		nameKey: 'dest_kinrin_name',
		timeKey: 'dest_kinrin_time',
		descKey: 'dest_kinrin_desc',
		destination: '33.266525,131.369144',
		travelMode: 'driving'
	},
	{
		id: 'mtyufu',
		nameKey: 'dest_mtyufu_name',
		timeKey: 'dest_mtyufu_time',
		descKey: 'dest_mtyufu_desc',
		destination: '33.264972,131.396639',
		travelMode: 'driving'
	},
	{
		id: 'beppu',
		nameKey: 'dest_beppu_name',
		timeKey: 'dest_beppu_time',
		descKey: 'dest_beppu_desc',
		destination: '別府市, Oita, Japan',
		travelMode: 'driving'
	},
	{
		id: 'fukuoka',
		nameKey: 'dest_fukuoka_name',
		timeKey: 'dest_fukuoka_time',
		descKey: 'dest_fukuoka_desc',
		destination: '福岡市, Fukuoka, Japan',
		travelMode: 'driving'
	}
] as const;

export interface SupportContact {
	id: string;
	titleKey: MessageKey;
	noteKey: MessageKey;
	displayNumber: string;
	secondaryNumber?: string;
	telHref: string;
	tone: 'danger' | 'primary' | 'info';
}

export const SUPPORT_CONTACTS: readonly SupportContact[] = [
	{
		id: 'ambulance',
		titleKey: 'contact_ambulance_title',
		noteKey: 'contact_ambulance_note',
		displayNumber: '119',
		telHref: 'tel:119',
		tone: 'danger'
	},
	{
		id: 'police',
		titleKey: 'contact_police_title',
		noteKey: 'contact_police_note',
		displayNumber: '110',
		telHref: 'tel:110',
		tone: 'danger'
	},
	{
		id: 'jnto',
		titleKey: 'contact_jnto_title',
		noteKey: 'contact_jnto_note',
		displayNumber: '050-3816-2787',
		secondaryNumber: '+81-50-3816-2787',
		telHref: 'tel:+815038162787',
		tone: 'info'
	},
	{
		id: 'knock',
		titleKey: 'contact_knock_title',
		noteKey: 'contact_knock_note',
		displayNumber: '+81-3-6823-8830',
		secondaryNumber: '03-6823-8830',
		telHref: 'tel:+81368238830',
		tone: 'primary'
	},
	{
		id: 'health',
		titleKey: 'contact_health_title',
		noteKey: 'contact_health_note',
		displayNumber: '097-582-0660',
		telHref: 'tel:0975820660',
		tone: 'info'
	}
] as const;

export function buildPropertyNavigationUrl(): string {
	return PROPERTY_MAP_SHARE_URL;
}

export function buildParkingNavigationUrl(): string {
	return PARKING_MAP_SHARE_URL;
}

export function buildDirectionsUrl(destination: string, travelMode: 'walking' | 'driving'): string {
	const origin = `${PROPERTY_COORDS_EXACT.lat},${PROPERTY_COORDS_EXACT.lng}`;
	const params = new URLSearchParams({
		api: '1',
		origin,
		destination,
		travelmode: travelMode
	});
	return `https://www.google.com/maps/dir/?${params.toString()}`;
}

export function resolveSafeOrigin(url: URL | string): string {
	try {
		const parsed = typeof url === 'string' ? new URL(url) : url;
		const host = parsed.hostname.toLowerCase();
		const isLocal =
			host === 'localhost' ||
			host === '127.0.0.1' ||
			host === '0.0.0.0' ||
			host === '::1' ||
			host.endsWith('.local');
		if (isLocal || parsed.protocol !== 'https:') {
			return CANONICAL_ORIGIN;
		}
		return parsed.origin;
	} catch {
		return CANONICAL_ORIGIN;
	}
}

export function generateArchitecturalSvgPlaceholder(
	title: string,
	badge: string,
	tone: 'default' | 'bath' = 'default'
): string {
	const safeTitle = title.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
	const safeBadge = badge.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
	const accent = tone === 'bath' ? '#4E656B' : '#C86D51';
	const bgEnd = tone === 'bath' ? '#EDF2F3' : '#F5E8DF';

	const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
		<defs>
			<linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
				<stop offset="0%" stop-color="#FAF4EE"/>
				<stop offset="100%" stop-color="${bgEnd}"/>
			</linearGradient>
		</defs>
		<rect width="800" height="600" fill="url(#g)"/>
		<rect x="28" y="28" width="744" height="544" rx="20" fill="none" stroke="${accent}" stroke-opacity="0.28" stroke-width="1.5"/>
		<path d="M290 295 L400 205 L510 295" fill="none" stroke="${accent}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
		<rect x="330" y="295" width="140" height="96" rx="6" fill="#FFFDFB" stroke="#8F5E48" stroke-width="2"/>
		<text x="400" y="130" text-anchor="middle" font-family="sans-serif" font-size="14" font-weight="600" letter-spacing="1.8" fill="${accent}">${safeBadge}</text>
		<text x="400" y="468" text-anchor="middle" font-family="Georgia, serif" font-size="24" fill="#2A2320">${safeTitle}</text>
		<text x="400" y="502" text-anchor="middle" font-family="sans-serif" font-size="14" fill="#6B574D">Yufu no Oto · 由布の音</text>
	</svg>`;

	return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
