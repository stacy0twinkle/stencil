import { formatTime } from '../data/time';

// Live "open now" status for any [data-hours-status] element.
// Hours are serialised into data-hours as JSON by the component.
type Day = { day: number; open: string | null; close: string | null };

const toMinutes = (t: string) => {
  const [h, m] = t.split(':').map(Number);
  return h * 60 + m;
};

export function describeHours(hours: Day[], now = new Date()) {
  const today = hours.find((h) => h.day === now.getDay());
  const mins = now.getHours() * 60 + now.getMinutes();

  if (today?.open && today.close) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (mins >= open && mins < close) return { open: true, text: `Open now · until ${formatTime(today.close)}` };
    if (mins < open) return { open: false, text: `Opens today at ${formatTime(today.open)}` };
  }

  for (let i = 1; i <= 7; i++) {
    const d = (now.getDay() + i) % 7;
    const next = hours.find((h) => h.day === d);
    if (next?.open) {
      const label = i === 1 ? 'tomorrow' : new Intl.DateTimeFormat('en', { weekday: 'long' }).format(
        new Date(now.getFullYear(), now.getMonth(), now.getDate() + i),
      );
      return { open: false, text: `Closed · opens ${label} at ${formatTime(next.open)}` };
    }
  }
  return { open: false, text: 'Closed' };
}

document.querySelectorAll<HTMLElement>('[data-hours-status]').forEach((el) => {
  const hours = JSON.parse(el.dataset.hours ?? '[]') as Day[];
  const render = () => {
    const status = describeHours(hours);
    const label = el.querySelector('[data-hours-text]');
    if (label) label.textContent = status.text;
    el.dataset.open = String(status.open);
  };
  render();
  window.setInterval(render, 60_000);
});

// Highlight today's row in any hours table.
const todayRow = document.querySelector<HTMLElement>(`[data-hours-day="${new Date().getDay()}"]`);
todayRow?.setAttribute('aria-current', 'date');
