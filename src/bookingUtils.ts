export function appointmentsOverlap(
  firstTime: string,
  firstDuration: number,
  secondTime: string,
  secondDuration: number
): boolean {
  const toMinutes = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours * 60 + minutes;
  };

  const firstStart = toMinutes(firstTime);
  const secondStart = toMinutes(secondTime);

  return firstStart < secondStart + secondDuration && secondStart < firstStart + firstDuration;
}

export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}
