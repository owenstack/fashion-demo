import { type RefObject, useEffect } from "react";

const focusableSelector = [
	"a[href]",
	"button:not([disabled])",
	"input:not([disabled])",
	"select:not([disabled])",
	"textarea:not([disabled])",
	"summary",
	'[tabindex]:not([tabindex="-1"])',
].join(", ");

type TabEvent = {
	key: string;
	shiftKey: boolean;
	preventDefault: () => void;
};

export function trapFocus(event: TabEvent, container: HTMLElement | null) {
	if (event.key !== "Tab" || !container) return;

	const focusable = Array.from(
		container.querySelectorAll<HTMLElement>(focusableSelector),
	).filter((element) => element.getClientRects().length > 0);

	if (focusable.length === 0) {
		event.preventDefault();
		return;
	}

	const first = focusable[0];
	const last = focusable[focusable.length - 1];
	const active = document.activeElement;

	if (event.shiftKey && (active === first || !container.contains(active))) {
		event.preventDefault();
		last.focus();
		return;
	}

	if (!event.shiftKey && (active === last || !container.contains(active))) {
		event.preventDefault();
		first.focus();
	}
}

export function useFocusTrap(
	open: boolean,
	containerRef: RefObject<HTMLElement | null>,
) {
	useEffect(() => {
		if (!open) return;
		const handleKeyDown = (event: KeyboardEvent) => {
			trapFocus(event, containerRef.current);
		};
		document.addEventListener("keydown", handleKeyDown, true);
		return () => document.removeEventListener("keydown", handleKeyDown, true);
	}, [open, containerRef]);
}
