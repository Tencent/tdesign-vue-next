export function getMonthByOffset(date: Date, offset: number) {
  const _date = new Date(date);
  return new Date(_date.getFullYear(), _date.getMonth() + offset, 1);
}

export function getYearByOffset(date: Date, offset: number) {
  const _date = new Date(date);
  return new Date(_date.getFullYear() + offset, _date.getMonth(), 1);
}

export const getPrevMonth = (date: Date) => getMonthByOffset(date, -1);
export const getNextMonth = (date: Date) => getMonthByOffset(date, 1);
export const getPrevYear = (date: Date) => getYearByOffset(date, -1);
export const getNextYear = (date: Date) => getYearByOffset(date, 1);
