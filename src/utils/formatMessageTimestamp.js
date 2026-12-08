import { format, isSameYear, isToday, isYesterday } from "date-fns";

export function formatMessageTimestamp(timestamp) {
  const date = new Date(timestamp);

  if (isToday(date)) {
    return format(date, "h:mm a");
  }

  if (isYesterday(date)) {
    return "Yesterday";
  }

  if (isSameYear(date, new Date())) {
    return format(date, "MMM d");
  }

  return format(date, "d/MM/yy, p");
}
