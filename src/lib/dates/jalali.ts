import { format } from "date-fns-jalali";
import { dateKeyToDate } from "./tehran";

const JALALI_DATE_FORMAT = "d MMMM";

export function formatJalaliDate(
  dateKey: string,
) {
  return format(
    dateKeyToDate(dateKey),
    JALALI_DATE_FORMAT,
  );
}

export function formatJalaliFullDate(
  dateKey: string,
) {
  return format(
    dateKeyToDate(dateKey),
    "EEEE d MMMM yyyy",
  );
}