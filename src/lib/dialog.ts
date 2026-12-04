/**
 * Mandatory light-dismiss fallback for browsers (such as Safari) that do not yet
 * support `<dialog closedby="any">` natively, per Modern Web Guidance.
 */
export function attachLightDismissFallback(
	dialog: HTMLDialogElement,
	onDismiss: () => void
): () => void {
	if ('closedBy' in HTMLDialogElement.prototype) {
		return () => {};
	}

	const handleClick = (event: MouseEvent) => {
		if (event.target !== dialog) return;
		const rect = dialog.getBoundingClientRect();
		const insideContent =
			rect.top <= event.clientY &&
			event.clientY <= rect.top + rect.height &&
			rect.left <= event.clientX &&
			event.clientX <= rect.left + rect.width;
		if (insideContent) return;
		onDismiss();
	};

	dialog.addEventListener('click', handleClick);
	return () => dialog.removeEventListener('click', handleClick);
}
