import { format, isToday, isYesterday } from "date-fns";

export function formatDateSeparator(timestamp) {
  const date = new Date(timestamp);

  if (isToday(date)) return "Today";

  if (isYesterday(date)) return "Yesterday";

  return format(date, "MMMM d, yyyy");
}
