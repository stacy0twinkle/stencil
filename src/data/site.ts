/**
 * Client configuration — the one file to edit per project.
 * Every feature flag below switches a module on/off without touching components.
 */

export const features = {
  /** Show the "Order Pickup" button in header + hero. */
  orderPickup: true,
  /** Show the table request module + "Request a Table" buttons. */
  tableRequest: true,
  /** Show the Google reviews showcase. */
  reviews: true,
};

export const business = {
  name: 'Maison Ardoise',
  shortName: 'Ardoise',
  tagline: 'Café & bistro',
  description:
    'Café and bistro on Bleecker Street in the West Village, New York. Espresso and pastries from 7:30 AM, dinner and natural wine from 6:30 PM.',
  // DEMO — replace with the client's details before launch.
  address: {
    street: '248 Bleecker St',
    district: 'New York, NY 10014',
    neighborhood: 'West Village',
    city: 'New York',
    region: 'NY',
    postcode: '10014',
    country: 'US',
  },
  // 555-01xx numbers are reserved for fiction; the email stays on .example until the client's domain is confirmed.
  phone: '(212) 555-0148',
  phoneHref: 'tel:+12125550148',
  email: 'hello@maisonardoise.example',
  instagram: { handle: '@maison.ardoise', url: 'https://instagram.com/maison.ardoise' },
  mapUrl: 'https://maps.google.com/?q=248+Bleecker+St+New+York+NY+10014',
};

/** Order pickup — any external ordering link (Square, Toast, DoorDash, own shop…). */
export const pickup = {
  label: 'Order Pickup',
  url: 'https://order.example.com/maison-ardoise',
};

/**
 * Table request.
 * mode 'form'     → built-in request form (posts JSON to `endpoint` if set, e.g. an n8n webhook;
 *                   with an empty endpoint it only shows the confirmation state — demo mode).
 * mode 'external' → "Request a Table" buttons link to `externalUrl` (OpenTable, Resy, Tock…)
 *                   and the in-page form is not rendered.
 * If you set an endpoint on another origin, also allow it in your CSP `connect-src`.
 */
export const booking = {
  mode: 'form' as 'form' | 'external',
  endpoint: '',
  externalUrl: 'https://www.opentable.com/',
  maxPartySize: 8,
  largeGroupNote: 'Nine or more? Call us and we will set up the long table.',
  timeSlots: ['12:00', '12:30', '13:00', '13:30', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00'],
  /** Minimum notice: requests must be at least this many hours before the visit. */
  minHoursAhead: 24,
  /** Days ahead a guest may request. */
  maxDaysAhead: 60,
};

/** Opening hours. `day` uses JS getDay(): 0 = Sunday. Times are 24h local strings; the site shows them as 12-hour AM/PM (data/time.ts). */
/** ASSUMED opening hours — confirm with the client. */
export const hours: { day: number; label: string; open: string | null; close: string | null }[] = [
  { day: 1, label: 'Monday', open: null, close: null },
  { day: 2, label: 'Tuesday', open: '07:30', close: '22:00' },
  { day: 3, label: 'Wednesday', open: '07:30', close: '22:00' },
  { day: 4, label: 'Thursday', open: '07:30', close: '23:00' },
  { day: 5, label: 'Friday', open: '07:30', close: '23:00' },
  { day: 6, label: 'Saturday', open: '08:30', close: '23:00' },
  { day: 0, label: 'Sunday', open: '08:30', close: '16:00' },
];

export const reviewsSummary = {
  rating: 4.9,
  count: '320+',
  url: 'https://www.google.com/maps/search/?api=1&query=Maison+Ardoise+New+York',
};

export const nav = [
  { label: 'Menu', href: '/menu' },
  { label: 'Reviews', href: '/#reviews', feature: 'reviews' as const },
  { label: 'Visit', href: '/#visit' },
].filter((item) => !item.feature || features[item.feature]);

/** Where "Request a Table" points, depending on booking mode. */
// Menu and the reservation form live on the second page, /menu.
export const menuHref = '/menu';
export const tableHref = booking.mode === 'external' ? booking.externalUrl : '/menu#reserve';
export const tableIsExternal = booking.mode === 'external';

export const fullAddress = `${business.address.street}, ${business.address.district}`;
