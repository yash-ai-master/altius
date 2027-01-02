const TIME_ZONE = "Europe/London";

function calendarDay(date: Date): number {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return Math.floor(Date.UTC(Number(values.year), Number(values.month) - 1, Number(values.day)) / 86_400_000);
}

/** The streak to store when a student completes work now. */
export function nextStreakDays(streakDays: number, lastActiveDate: Date | null, now = new Date()): number {
  if (!lastActiveDate) return 1;
  const gap = calendarDay(now) - calendarDay(lastActiveDate);
  if (gap === 0) return Math.max(1, streakDays);
  if (gap === 1) return Math.max(1, streakDays + 1);
  return 1;
}

/** A streak stays current through today and expires after a full missed day. */
export function currentStreakDays(streakDays: number, lastActiveDate: Date | null, now = new Date()): number {
  if (!lastActiveDate || streakDays < 1) return 0;
  const gap = calendarDay(now) - calendarDay(lastActiveDate);
  return gap >= 0 && gap <= 1 ? streakDays : 0;
}
