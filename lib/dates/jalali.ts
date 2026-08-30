import { format } from "date-fns-jalali";
import { dateKeyToDate } from "./tehran";

export function formatJalaliDate(dateKey: string) {
  return format(
    dateKeyToDate(dateKey),
    "d MMMM",
  );
}

export function formatJalaliFullDate(dateKey: string) {
  return format(
    dateKeyToDate(dateKey),
    "EEEE d MMMM yyyy",
  );
}