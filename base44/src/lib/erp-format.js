export const money = (value) => new Intl.NumberFormat('he-IL', { style: 'currency', currency: 'ILS', minimumFractionDigits: 2 }).format(Number(value || 0));
export const displayDate = (value) => value ? new Intl.DateTimeFormat('he-IL', {day:'2-digit',month:'2-digit',year:'numeric',timeZone:'Asia/Jerusalem'}).format(new Date(value)) : '—';
