// Facts of Автошкола «Еліта» — only from veon/client.json (ids in comments). Nothing invented here.

export interface Phone { display: string; tel: string; note: string }
export interface Channel { name: string; href: string }
export interface Branch { street: string; detail?: string; query: string }
export interface Package { hours: number; price: number }

/** company.contacts.phones[0..3] (W-F013) */
export const mainPhone: Phone = { display: "+38 073 236 87 94", tel: "+380732368794", note: "основний" };
export const otherPhones: Phone[] = [
  { display: "+38 063 750 28 63", tel: "+380637502863", note: "Консультація щодо категорії" },
  { display: "+38 073 895 34 95", tel: "+380738953495", note: "Питання розстрочки" },
  { display: "+38 093 508 09 65", tel: "+380935080965", note: "Консультація" },
];
export const installmentPhone: Phone = otherPhones[1];

/** company.contacts.messengers[0..2]; turbo_drive_bot is not shown (W-I006) */
export const channels: Channel[] = [
  { name: "Viber", href: "viber://pa?chatURI=avto_shkola" },
  { name: "WhatsApp", href: "https://wa.me/380685481213" },
  { name: "Telegram", href: "https://t.me/Driver_school1_bot" },
];

/** socials (status: confirmed) */
export const socials: Channel[] = [
  { name: "Instagram", href: "https://www.instagram.com/elita_autoshkola" },
  { name: "YouTube", href: "https://youtube.com/@elita_avtoshkola" },
];

/** company.geography[1..4], W-F003 */
export const branches: Branch[] = [
  { street: "Коновальця, 100", detail: "White center, 3-й поверх, офіс 304", query: "вул. Коновальця, 100, Івано-Франківськ" },
  { street: "Південний бульвар, 20", query: "Південний бульвар, 20, Івано-Франківськ" },
  { street: "Приозерна, 32", query: "вул. Приозерна, 32, Івано-Франківськ" },
  { street: "Галицька, 139А", query: "вул. Галицька, 139А, Івано-Франківськ" },
];
export const mapHref = (b: Branch): string =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(b.query)}`;

/** products_services[0..1], W-F006 */
export const theory = { price: 3500, oldPrice: 5000, half: 1750 };
export const hourPrice = 700;
export const packages: Package[] = [10, 20, 30, 40, 50].map((hours) => ({ hours, price: hours * hourPrice }));

/** W-F010 — models without counts (W-I006) */
export const fleet = {
  manual: ["Hyundai Accent", "Kia Rio"],
  automatic: ["Hyundai Elantra", "Chery EQ1", "Kia Rio", "Hyundai Sonata"],
};

/** business_lines[2] */
export const services: string[] = [
  "Експрес-курс",
  "Жіночий курс",
  "VIP-урок на Ford Mustang",
  "Додаткові уроки",
  "Водіння в місті",
  "Водіння на автодромі",
  "Відновлення навичок",
  "Подарункові сертифікати",
];

export const uah = (n: number): string =>
  `${new Intl.NumberFormat("uk-UA").format(n).replace(/\s/g, " ")} ₴`;

export const FUTURE = "Розділ у розробці";
