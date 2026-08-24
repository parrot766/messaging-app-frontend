import { format, isToday, isYesterday } from "date-fns";

export function formatMessageTimestamp(timestamp) {
  const date = new Date(timestamp);

  if (isToday(date)) {
    return format(date, "p");
  }

  if (isYesterday(date)) {
    return `Yesterday, ${format(date, "p")}`;
  }

  return format(date, "MMM d, p");
}
