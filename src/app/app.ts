import { mountClock } from "../features/clock/clock.ts";

export function startApp(root: HTMLElement): void {
  mountClock(root);
}
