export function addDaysToTimestamp(days: number, timestamp: number) {
  return timestamp + days * (24 * 60 * 60 * 1000);
}
