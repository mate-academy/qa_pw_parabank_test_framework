export function shiftDate(dateString, days) {
  const [month, day, year] = dateString.split('-').map(Number);
  const date = new Date(year, month - 1, day);

  date.setDate(date.getDate() + days);

  const newMonth = String(date.getMonth() + 1).padStart(2, '0');
  const newDay = String(date.getDate()).padStart(2, '0');

  return `${newMonth}-${newDay}-${date.getFullYear()}`;
}