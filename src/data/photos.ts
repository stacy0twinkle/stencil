/**
 * STAND-IN PHOTOGRAPHS — Unsplash License (free for commercial use, hotlinked from images.unsplash.com
 * as Unsplash's guidelines ask). Replace each `id` with the client's own photos before launch.
 * The footer credits Unsplash; photographer names stay listed here (`by`).
 *
 * Art direction (keep it when replacing): one place, one light — dark wood, warm lamps, low evening
 * light, cream cups. No bright white rooms, no cool/blue tones, no street scenes from another city.
 * A shared colour grade is applied in global.css (img[data-photo]).
 */
export interface Photo {
  id: string; // Unsplash image id: the part after "photo-" in images.unsplash.com/photo-…
  alt: string;
  by: string; // photographer (kept for reference; the footer credits Unsplash only)
}

export const photos = {
  // Room
  heroRoom: { id: '1776775451865-384d785eb96d', alt: 'Long dining room with dark wood, set tables and warm lamps', by: 'Haberdoedas' },
  windowSeat: { id: '1769985840536-453bf8e3a131', alt: 'Cup on a wooden table by the café window', by: 'Haberdoedas' },
  barCorner: { id: '1770991954295-b1127cee8b01', alt: 'Dim coffee bar with plants and the espresso machine', by: 'Haberdoedas' },
  plantsRoom: { id: '1714328101501-3594de6cb80f', alt: 'Corner of the room with plants, wooden chairs and warm light', by: 'Volodymyr Dobrovolskyy' },
  lampsRoom: { id: '1650490534612-d9ba46776916', alt: 'Dining room in the evening under low lamps', by: 'Decima Athens' },
  whiteTables: { id: '1766832255363-c9f060ade8b0', alt: 'Tables laid with white cloths in a wood-panelled room', by: 'Tanja Tepavac' },

  // Coffee
  espressoShot: { id: '1609050471053-8636409f9f5b', alt: 'Espresso pouring from the portafilter into a white cup', by: 'Nathan Dumlao' },
  cappuccino: { id: '1497636577773-f1231844b336', alt: 'Cappuccino with a leaf of latte art on a dark wooden table', by: 'Nathan Dumlao' },
  latteCups: { id: '1509042239860-f550ce710b93', alt: 'Latte in a mug on a wooden table', by: 'Nathan Dumlao' },
  latteFour: { id: '1529892485617-25f63cd7b1e9', alt: 'Four lattes with latte art on a round wooden table', by: 'Nathan Dumlao' },
  latteCroissants: { id: '1515823662972-da6a2e4d3002', alt: 'Latte surrounded by croissants on a dark table', by: 'Nathan Dumlao' },

  // Bakery
  croissantPlate: { id: '1612366747681-e4ca6992b1e9', alt: 'Croissants on a wooden tray beside a cup of coffee', by: 'Kobby Mendez' },
  croissantTray: { id: '1530610476181-d83430b64dcd', alt: 'Croissants piled on a metal tray', by: 'Kavita Joshi Rai' },
  cornerTable: { id: '1542372147193-a7aca54189cd', alt: 'Latte, croissant and an open book on a small café table', by: 'Rizky Subagja' },

  // Evening
  candlelit: { id: '1778694277039-5cbf0b9a1fcf', alt: 'Guests at a candlelit dinner in the dim dining room', by: 'Romain Gal' },
  dinnerTable: { id: '1414235077428-338989a2e8c0', alt: 'Plated dinner and wine glasses on a busy table', by: 'Jay Wennington' },
  wineTable: { id: '1599458252573-56ae36120de1', alt: 'Plate and wine glass on a wooden table in the evening', by: 'Hitesh Dewasi' },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Unsplash imgix URL at a given width (and optional aspect ratio h/w). */
export const photoUrl = (p: Photo, w: number, ratio?: number) => {
  const params = new URLSearchParams({ auto: 'format', fit: 'crop', q: '72', w: String(w) });
  if (ratio) params.set('h', String(Math.round(w * ratio)));
  return `https://images.unsplash.com/photo-${p.id}?${params}`;
};

export const credits = [...new Set(Object.values(photos).map((p) => p.by))];
