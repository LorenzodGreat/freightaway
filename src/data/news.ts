// Sample posts from the design. Replace with posts from your CMS or API.

export type Category = 'ship' | 'promo' | 'alert' | 'company';

export const categories: Record<Category, { label: string; chip: string; bg: string; fg: string }> = {
  ship: { label: 'Shipment updates', chip: 'Shipment update', bg: '#E8EFFF', fg: '#1546C9' },
  promo: { label: 'Promotions', chip: 'Promotion', bg: '#E3F3EA', fg: '#11653A' },
  alert: { label: 'Service alerts', chip: 'Service alert', bg: '#FFE7D4', fg: '#8A3B05' },
  company: { label: 'Company news', chip: 'Company news', bg: '#EEF2FA', fg: '#3B4866' },
};

export type Post = { id: string; cat: Category; iso: string; date: string; title: string; excerpt: string };

export const featured: Post & { code: string } = {
  id: 'free-pickup',
  cat: 'promo',
  iso: '2026-12-10',
  date: 'Dec 10, 2026',
  title: 'Free door pickup on every shipment through December 31',
  excerpt:
    'Skip the drop-off line this season. Book any Standard Air or Economy Ocean shipment and we’ll collect it from your home or business at no charge.',
  code: '[PROMO CODE]',
};

export const posts: Post[] = [
  { id: 'miami-weather', cat: 'alert', iso: '2026-12-12', date: 'Dec 12, 2026', title: 'Weather may delay some Miami departures', excerpt: 'Storms in South Florida could hold some flights for up to 24 hours. If your delivery date changes, your tracking page will show the new one.' },
  { id: 'holiday-deadlines', cat: 'ship', iso: '2026-12-08', date: 'Dec 8, 2026', title: 'Holiday deadlines: what to ship, and when', excerpt: 'Our cut-off dates for every service, so your gifts arrive before Christmas, plus our hours over the holidays.' },
  { id: 'ocean-10', cat: 'promo', iso: '2026-12-01', date: 'Dec 1, 2026', title: 'Save 10% on your first ocean shipment', excerpt: 'New to Economy Ocean? Take 10% off your first booking with code [PROMO CODE]. Ends [END DATE].' },
  { id: 'customs-early', cat: 'ship', iso: '2026-11-24', date: 'Nov 24, 2026', title: 'Customs paperwork now filed before your package lands', excerpt: 'We now send customs documents while your shipment is still in the air, so clearance starts the moment it arrives.' },
  { id: 'new-dropoff', cat: 'company', iso: '2026-11-15', date: 'Nov 15, 2026', title: 'New drop-off location in [CITY]', excerpt: 'Drop off parcels at our new counter at [ADDRESS], open [OPENING HOURS].' },
  { id: 'maintenance', cat: 'alert', iso: '2026-11-03', date: 'Nov 3, 2026', title: 'Website maintenance on Sunday, Nov 9', excerpt: 'Booking and tracking may be unavailable from [START TIME] to [END TIME]. Shipments already on the move are not affected.' },
];
