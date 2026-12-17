// Zentrale Kontaktdaten - hier ändern, nicht in den einzelnen Komponenten.
export const CONTACT = {
  name: 'Tabak & Postfiliale Bruckmühl',
  owner: 'Albert Stahuber e.K.',
  street: 'Wernher-von-Braun-Straße 18',
  city: '83052 Bruckmühl',
  get address() {
    return `${this.street}, ${this.city}`;
  },
  phone: '08062 7251527',
  phoneHref: 'tel:+4980627251527',
  email: 'partner-7482@de.eg.group',
  get emailHref() {
    return `mailto:${this.email}`;
  },
  website: 'https://tabakpostbruckmuehl.com',
  websiteLabel: 'tabakpostbruckmuehl.com',
  openingHours: [
    'Montag – Freitag: 11:00 – 19:00 Uhr',
    'Samstag: 9:00 – 16:00 Uhr',
    'Sonn- & Feiertag: geschlossen',
  ],
};

export default CONTACT;
