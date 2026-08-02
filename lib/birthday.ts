import { site } from "@/lib/site";

/**
 * Birthday + clock maths, anchored to Asia/Tehran.
 *
 * Everything here deliberately works from the *Tehran* calendar date rather
 * than the visitor's. A friend opening the page from Toronto must see the
 * cake on the same day Parham does, so we never touch local `getDate()`.
 */

const BIRTH_MONTH = 8; // August
const BIRTH_DAY = 14;
const BIRTH_YEAR = Number(site.birthday.slice(0, 4)); // 2008

export type TehranParts = {
  year: number;
  month: number; // 1-12
  day: number;
  hour: number; // 0-23
  minute: number;
  second: number;
};

/** Extracts the wall-clock date/time in Tehran, whatever the visitor's zone. */
export function tehranParts(now: Date = new Date()): TehranParts {
  const parts = new Intl.DateTimeFormat("en-US", {
    timeZone: "Asia/Tehran",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    // h23 avoids engines that render midnight as "24".
    hourCycle: "h23",
  }).formatToParts(now);

  const get = (type: Intl.DateTimeFormatPartTypes) =>
    Number(parts.find((p) => p.type === type)?.value ?? 0);

  return {
    year: get("year"),
    month: get("month"),
    day: get("day"),
    hour: get("hour"),
    minute: get("minute"),
    second: get("second"),
  };
}

export type BirthdayState = {
  /** Completed years, correct on the day itself. */
  age: number;
  /** The age being reached at the next birthday. */
  turning: number;
  isBirthday: boolean;
  daysUntil: number;
  hoursUntil: number;
  minutesUntil: number;
  /** Progress 0..1 through the current year of life. */
  yearProgress: number;
};

export function birthdayState(now: Date = new Date()): BirthdayState {
  const t = tehranParts(now);

  const isBirthday = t.month === BIRTH_MONTH && t.day === BIRTH_DAY;

  // Completed years: subtract one if this year's birthday hasn't landed yet.
  let age = t.year - BIRTH_YEAR;
  if (t.month < BIRTH_MONTH || (t.month === BIRTH_MONTH && t.day < BIRTH_DAY)) {
    age -= 1;
  }

  // Day arithmetic via Date.UTC on the Tehran calendar numbers — no DST or
  // offset drift, because both sides are plain civil dates.
  const todayUTC = Date.UTC(t.year, t.month - 1, t.day);
  const thisYear = Date.UTC(t.year, BIRTH_MONTH - 1, BIRTH_DAY);
  const nextUTC =
    todayUTC > thisYear
      ? Date.UTC(t.year + 1, BIRTH_MONTH - 1, BIRTH_DAY)
      : thisYear;

  const daysUntil = Math.round((nextUTC - todayUTC) / 86_400_000);

  // Remaining hours/minutes inside the final day, so the countdown keeps
  // moving once it drops under 24 hours.
  const secondsToday = t.hour * 3600 + t.minute * 60 + t.second;
  const secondsLeftToday = 86_400 - secondsToday;
  const totalSecondsUntil =
    daysUntil === 0 ? 0 : (daysUntil - 1) * 86_400 + secondsLeftToday;

  const hoursUntil = Math.floor(totalSecondsUntil / 3600);
  const minutesUntil = Math.floor((totalSecondsUntil % 3600) / 60);

  const prevUTC =
    todayUTC > thisYear ? thisYear : Date.UTC(t.year - 1, BIRTH_MONTH - 1, BIRTH_DAY);
  const yearProgress = Math.min(
    1,
    Math.max(0, (todayUTC - prevUTC) / (nextUTC - prevUTC))
  );

  return {
    age,
    turning: isBirthday ? age : age + 1,
    isBirthday,
    daysUntil,
    hoursUntil,
    minutesUntil,
    yearProgress,
  };
}

/** "17:24" in Tehran. */
export function tehranTime(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tehran",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(now);
}

/** "Sun, 2 Aug" in Tehran. */
export function tehranDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Tehran",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(now);
}

/** "۱۱ مرداد ۱۴۰۵" — the Persian civil date in Tehran. */
export function tehranPersianDate(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
    timeZone: "Asia/Tehran",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
}

/** True between 08:00 and midnight Tehran — "probably awake". */
export function isAwake(now: Date = new Date()): boolean {
  const { hour } = tehranParts(now);
  return hour >= 8 && hour < 24;
}
