import { format, isToday, isYesterday } from "date-fns";

export function formatMessageTimestamp(timestamp) {
  const date = new Date(timestamp);

  if (isToday(date)) {
    return format(date, "p");
  }

  return format(date, "d/MM/yy, p");
}
