export const isValidDate = (dateString: string): boolean => {
  const timestamp = Date.parse(dateString);
  return !isNaN(timestamp);
};

export const isBeforeOrEqual = (dateFrom: string, dateTo: string): boolean => {
  return new Date(dateFrom) <= new Date(dateTo);
};
