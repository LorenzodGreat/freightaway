// Sample figures from the design. Replace with your real rate card.

export type Zone = { id: string; name: string; note: string; tableNote: string };
export type Service = {
  id: 'ocean' | 'air';
  name: string;
  transit: string;
  /** Lowest price charged for a shipment on this service, in USD. */
  minimum: number;
  badge?: string;
};

export const zones: Zone[] = [
  { id: 'na', name: 'USA & Canada', note: 'All states and provinces', tableNote: 'All 50 states and provinces' },
  { id: 'row', name: 'Rest of world', note: 'Everywhere else we deliver', tableNote: 'Everywhere else we deliver' },
];

export const services: Service[] = [
  { id: 'ocean', name: 'Economy Ocean', transit: '7–12 business days', minimum: 12, badge: 'Lowest price' },
  { id: 'air', name: 'Standard Air', transit: '3–5 business days', minimum: 18 },
];

/** USD per pound, by zone id then service id. */
export const perPound: Record<string, Record<Service['id'], number>> = {
  na: { ocean: 1.24, air: 2.95 },
  row: { ocean: 3.44, air: 8.2 },
};

/** Placeholder exchange rate: Jamaican dollars per US dollar. */
export const JMD_PER_USD = 157;

export const extraCharges = [
  { name: 'Fuel surcharge', when: 'Built into every rate above', price: null },
  { name: 'Residential delivery', when: 'Delivery to a home address', price: '$4.00 / package' },
  { name: 'Pickup at your door', when: 'Instead of dropping off at a Freightaway location', price: '$10.00 / pickup' },
  { name: 'Customs clearance', when: 'Every international shipment', price: '$8.00 / shipment' },
  { name: 'Insurance', when: 'Optional cover for the declared value', price: '1.5% of value, $2.00 min' },
  { name: 'Oversize', when: 'Any side over 48 in., or over 150 lb', price: '$35.00 / package' },
  { name: 'Duties and taxes', when: 'Set by the destination country', price: 'At cost' },
];

export type Currency = 'USD' | 'JMD';

export function formatMoney(usd: number, currency: Currency) {
  const value = currency === 'JMD' ? usd * JMD_PER_USD : usd;
  const symbol = currency === 'JMD' ? 'J$' : '$';
  return symbol + value.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

/** Billable pounds: rounded up to the next whole pound. 0 if the input isn't a positive number. */
export function billablePounds(input: string) {
  const n = parseFloat(input.replace(',', '.'));
  return Number.isFinite(n) && n > 0 ? Math.ceil(n) : 0;
}

export function quote(zoneId: string, service: Service, pounds: number) {
  const rate = perPound[zoneId][service.id];
  const raw = rate * pounds;
  return { rate, total: Math.max(service.minimum, raw), atMinimum: pounds > 0 && raw < service.minimum };
}
