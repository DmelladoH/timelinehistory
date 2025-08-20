export function getFormattedYear(year: number): string {
  const isBeforeChrist = year < 0;
  const yearFormatted = Math.abs(year)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, " ");

  return `${yearFormatted}${isBeforeChrist ? " BC" : ""}`;
}
