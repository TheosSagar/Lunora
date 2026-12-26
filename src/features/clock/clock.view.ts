export function createClockView(): string {
  return `
    <section class="clock" aria-label="Current time and date">
      <div class="clock__time-row">
        <time class="clock__time" id="clock-time">--:--</time>
        <span class="clock__period" id="clock-period">AM</span>
      </div>

      <div class="clock__date-row">
        <span class="clock__line" aria-hidden="true"></span>
        <time class="clock__date" id="clock-date">
          Loading date...
        </time>
        <span class="clock__line" aria-hidden="true"></span>
      </div>
    </section>
  `;
}
