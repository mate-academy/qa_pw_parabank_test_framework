const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function formatCurrency(amount) {
  const value = Number(amount);
  const sign = value < 0 ? '-' : '';

  return `${sign}$${Math.abs(value).toFixed(2)}`;
}

// Parabank shows dates as 'MM-DD-YYYY'
export function monthNameFromDate(date) {
  const monthIndex = Number(date.split('-')[0]) - 1;

  return MONTHS[monthIndex];
}

export function otherMonthName(monthName) {
  const index = MONTHS.indexOf(monthName);

  return MONTHS[(index + 6) % MONTHS.length];
}
