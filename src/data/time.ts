/** Data keeps 24-hour "HH:MM" strings; the site shows US 12-hour time: "19:30" → "7:30 PM". */
export const formatTime = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  const period = h >= 12 ? 'PM' : 'AM';
  const hour = h % 12 || 12;
  return `${hour}:${String(m).padStart(2, '0')} ${period}`;
};
