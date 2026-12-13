// Sample shipment from the design. Replace with a call to your tracking API.

export type StepState = 'done' | 'current' | 'todo';

export const sampleShipment = {
  number: 'BW 4821 7730 19',
  status: 'Out for delivery',
  onTime: true,
  eta: 'today, Dec 12, by 6:00 PM',
  steps: [
    { label: 'Picked up', when: 'Dec 9', state: 'done' as StepState, icon: 'check' as const },
    { label: 'In transit', when: 'Dec 10', state: 'done' as StepState, icon: 'check' as const },
    { label: 'Customs cleared', when: 'Dec 11', state: 'done' as StepState, icon: 'check' as const },
    { label: 'Out for delivery', when: 'Today, 8:14 AM', state: 'current' as StepState, icon: 'truck' as const },
    { label: 'Delivered', when: 'Expected today', state: 'todo' as StepState, icon: 'home' as const },
  ],
  history: [
    { date: 'Dec 12', time: '8:14 AM', event: 'Out for delivery', place: 'Kingston, Jamaica' },
    { date: 'Dec 12', time: '6:02 AM', event: 'Arrived at delivery facility', place: 'Kingston, Jamaica' },
    { date: 'Dec 11', time: '4:45 PM', event: 'Cleared customs', place: 'Kingston, Jamaica' },
    { date: 'Dec 11', time: '1:20 PM', event: 'Arrived at destination airport', place: 'Kingston, Jamaica' },
    { date: 'Dec 10', time: '9:35 PM', event: 'Departed origin facility', place: 'Miami, FL, USA' },
    { date: 'Dec 10', time: '2:10 PM', event: 'Processed at origin facility', place: 'Miami, FL, USA' },
    { date: 'Dec 9', time: '4:30 PM', event: 'Picked up', place: 'Miami, FL, USA' },
  ],
  details: [
    ['Service', 'Standard Air'],
    ['From', 'Miami, FL, USA'],
    ['To', 'Kingston, Jamaica'],
    ['Weight', '12 lb · 1 package'],
    ['Signature', 'Required'],
    ['Reference', '[ORDER NUMBER]'],
  ] as const,
};
