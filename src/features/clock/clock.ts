import { getCurrentWindow } from "@tauri-apps/api/window";

import "./clock.css";
import { createClockView } from "./clock.view";

export function mountClock(root: HTMLElement): () => void {
  root.innerHTML = createClockView();

  const timeElement = root.querySelector<HTMLTimeElement>("#clock-time");

  const periodElement = root.querySelector<HTMLSpanElement>("#clock-period");

  const dateElement = root.querySelector<HTMLTimeElement>("#clock-date");

  if (!timeElement || !periodElement || !dateElement) {
    throw new Error("Could not initialize the clock elements.");
  }

  const clockTimeElement = timeElement;
  const clockPeriodElement = periodElement;
  const clockDateElement = dateElement;

  const appWindow = getCurrentWindow();

  // Start moving the native window when the user clicks and drags.
  function handleMouseDown(event: MouseEvent): void {
    if (event.button !== 0) return;

    void appWindow.startDragging().catch((error: unknown) => {
      console.error("Unable to drag Lunora:", error);
    });
  }

  root.addEventListener("mousedown", handleMouseDown);

  const timeFormatter = new Intl.DateTimeFormat("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });

  const dateFormatter = new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "2-digit",
    year: "numeric",
  });

  function updateClock(): void {
    const now = new Date();
    const parts = timeFormatter.formatToParts(now);

    const hours = parts.find((part) => part.type === "hour")?.value ?? "12";

    const minutes = parts.find((part) => part.type === "minute")?.value ?? "00";

    const period =
      parts.find((part) => part.type === "dayPeriod")?.value ?? "AM";

    clockTimeElement.textContent = `${hours}:${minutes}`;
    clockPeriodElement.textContent = period.toUpperCase();
    clockDateElement.textContent = dateFormatter.format(now);

    clockTimeElement.dateTime = now.toISOString();
    clockDateElement.dateTime = now.toISOString();
  }

  updateClock();

  const delay = 60_000 - (Date.now() % 60_000);

  let intervalId: number | undefined;

  const timeoutId = window.setTimeout(() => {
    updateClock();
    intervalId = window.setInterval(updateClock, 60_000);
  }, delay);

  return () => {
    root.removeEventListener("mousedown", handleMouseDown);

    window.clearTimeout(timeoutId);

    if (intervalId !== undefined) {
      window.clearInterval(intervalId);
    }

    root.replaceChildren();
  };
}
