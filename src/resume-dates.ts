const formatter = new Intl.DateTimeFormat('en-US', {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
});
export const formatResumeDate = (date: Date) => formatter.format(date);

export const formatPeriod = (start: Date, end?: Date) =>
  formatResumeDate(start) + ' – ' + (end ? formatResumeDate(end) : 'Present');

export const calculateDuration = (startDateString: Date, endDateString?: Date | null): string => {
  const startDate = new Date(startDateString);
  const endDate = endDateString ? new Date(endDateString) : new Date();

  let years = endDate.getUTCFullYear() - startDate.getUTCFullYear();
  let months = endDate.getUTCMonth() - startDate.getUTCMonth();

  if (endDate.getUTCDate() < startDate.getUTCDate()) {
    months--;
  }

  if (months < 0) {
    years--;
    months += 12;
  }

  if (years === 0 && months === 0) {
    months = 1;
  }

  const yearString = years > 0 ? `${years} year${years > 1 ? 's' : ''}` : '';
  const monthString = months > 0 ? `${months} month${months > 1 ? 's' : ''}` : '';

  return [yearString, monthString].filter(Boolean).join(' ');
};
