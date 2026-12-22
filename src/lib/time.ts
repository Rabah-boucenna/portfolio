/** Algeria stays on UTC+1 all year. */
export function algiersTime(now: Date): string {
  return new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Africa/Algiers', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false,
  }).format(now);
}
