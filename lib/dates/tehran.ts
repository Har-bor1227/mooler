const TIME_ZONE = "Asia/Tehran";

const WEEKDAY_MAP = {
  Saturday: "SATURDAY",
  Sunday: "SUNDAY",
  Monday: "MONDAY",
  Tuesday: "TUESDAY",
  Wednesday: "WEDNESDAY",
  Thursday: "THURSDAY",
  Friday: "FRIDAY",
} as const;

export type TehranWeekday =
  (typeof WEEKDAY_MAP)[keyof typeof WEEKDAY_MAP];

export function getTehranParts(date = new Date()) {
  const formatter = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });

  const parts = formatter.formatToParts(date);

  const values = Object.fromEntries(
    parts
      .filter((part) => part.type !== "literal")
      .map((part) => [part.type, part.value]),
  );

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day),
    hour: Number(values.hour),
    minute: Number(values.minute),
  };
}

export function getTehranDateKey(date = new Date()) {
  const parts = getTehranParts(date);

  return [
    parts.year,
    String(parts.month).padStart(2, "0"),
    String(parts.day).padStart(2, "0"),
  ].join("-");
}

export function getTehranMinutes(date = new Date()) {
  const parts = getTehranParts(date);

  return parts.hour * 60 + parts.minute;
}

export function getWeekdayForTehranDate(
  date: Date,
): TehranWeekday {
  const weekday = new Intl.DateTimeFormat("en-US", {
    timeZone: TIME_ZONE,
    weekday: "long",
  }).format(date);

  const mapped =
    WEEKDAY_MAP[
      weekday as keyof typeof WEEKDAY_MAP
    ];

  if (!mapped) {
    throw new Error(`Unsupported weekday: ${weekday}`);
  }

  return mapped;
}

export function addCalendarDays(
  dateKey: string,
  amount: number,
) {
  const [year, month, day] = dateKey
    .split("-")
    .map(Number);

  const date = new Date(
    Date.UTC(
      year,
      month - 1,
      day,
      12,
      0,
      0,
    ),
  );

  date.setUTCDate(date.getUTCDate() + amount);

  return date.toISOString().slice(0, 10);
}

export function dateKeyToDate(dateKey: string) {
  const [year, month, day] = dateKey
    .split("-")
    .map(Number);

  return new Date(
    Date.UTC(
      year,
      month - 1,
      day,
      12,
      0,
      0,
    ),
  );
}