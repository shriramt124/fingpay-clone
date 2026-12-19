import type { KeyboardEvent } from "react";

/**
 * Keyboard support for a `role="tablist"` container, following the WAI-ARIA
 * tabs pattern (automatic activation): arrow keys move between tabs, Home/End
 * jump to the first/last tab. Pair with roving tabindex on the tab buttons.
 */
export function onTablistKeyDown(
  event: KeyboardEvent<HTMLElement>,
  orientation: "horizontal" | "vertical" = "horizontal",
) {
  const prevKey = orientation === "vertical" ? "ArrowUp" : "ArrowLeft";
  const nextKey = orientation === "vertical" ? "ArrowDown" : "ArrowRight";
  if (![prevKey, nextKey, "Home", "End"].includes(event.key)) return;

  const tabs = Array.from(
    event.currentTarget.querySelectorAll<HTMLElement>('[role="tab"]'),
  );
  const current = tabs.indexOf(document.activeElement as HTMLElement);
  if (current === -1 || tabs.length === 0) return;

  let next = current;
  if (event.key === nextKey) next = (current + 1) % tabs.length;
  else if (event.key === prevKey) next = (current - 1 + tabs.length) % tabs.length;
  else if (event.key === "Home") next = 0;
  else if (event.key === "End") next = tabs.length - 1;

  event.preventDefault();
  tabs[next].focus();
  tabs[next].click();
}
