// Services & prices — mirrors the Setmore booking page.
// Each `book` link opens Setmore with that service already selected.
export type Service = { name: string; mins: number; price: number; desc: string; book: string; featured?: boolean };

const SETMORE = 'https://youvngprcuts.setmore.com/yeremie';
const STAFF = '7fa04f46-c614-4ab5-b81d-f065a52b5ae2';
const link = (id: string) =>
  `${SETMORE}?step=time-slot&products=${id}&type=service&staff=${STAFF}&staffSelected=false`;

export const services: Service[] = [
  { name: 'Haircut + Beard', mins: 70, price: 70, desc: 'Full haircut plus beard trim and line-up.', book: link('6d2a637f-9e1a-48f8-a8ae-8cc5eab72efe'), featured: true },
  { name: 'Regular Haircut', mins: 45, price: 50, desc: 'Fade, taper or classic cut.',              book: link('25817738-36d4-4a41-84f3-3b86de93a685'), featured: true },
  { name: 'Line Up + Beard Trim', mins: 45, price: 40, desc: 'Line-up plus beard trim. No haircut.', book: link('612dcb21-c32f-4b2e-8cf3-160a6dc7183e') },
  { name: 'Beard Only',      mins: 20, price: 30, desc: 'Beard trim and line-up.',                   book: link('9e4e4231-a113-403f-b20e-b879c39469d9') },
  { name: 'Design',          mins: 15, price: 10, desc: 'Add a hair design.',                       book: link('fec88c8e-8ad3-4f29-9e13-c7b9ffed981e') },
];

export const duration = (m: number) => (m >= 60 ? `${Math.floor(m / 60)} hr${m % 60 ? ` ${m % 60} min` : ''}` : `${m} min`);
