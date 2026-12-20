// Central business details (NAP), used by the header, footer, schema markup and location pages.
// Keep these identical to the Google Business Profile.
// Twilight Automation is a service-area business: the street address is NOT published (schema or footer).
export const SITE_URL = 'https://twilightautomation.com';

export const business = {
  name: 'Twilight Automation',
  // Name as on the Google Business Profile.
  gbpName: 'Twilight Automation | Electrical Engineering & Automation Services',
  description:
    'Twilight Automation provides electrical engineering, control panel design, PLC/HMI programming, CAD services, preventive maintenance and 24/7 troubleshooting and support for manufacturers across the Quad Cities of Iowa and Illinois.',
  url: SITE_URL,
  email: 'info@twilightautomation.com',
  telephone: '+1-563-278-7896',
  telephoneDisplay: '563-278-7896',
  telephoneHref: 'tel:5632787896',
  logo: `${SITE_URL}/images/logo.png`,
  priceRange: '$$',
  // City shown publicly (no street address: service-area business).
  locality: 'Clinton',
  region: 'IA',
  regionName: 'Iowa',
  postalCode: '52732',
  geo: { latitude: 41.8445, longitude: -90.1887 },
  facebook: 'https://www.facebook.com/Twilightautomation/',
  youtube: 'https://www.youtube.com/twilightautomation',
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Google&query_place_id=ChIJ3_TgMpXY4qsRpvSuhKggVqw',
  // "Review Us on Google" link from the original footer (Google search with the reviews panel open).
  reviewUrl:
    'https://www.google.com/search?q=twilight+automation&rlz=1C1CHBF_enUS1089US1089&oq=twilight+automation&gs_lcrp=EgZjaHJvbWUqCggAEAAY4wIYgAQyCggAEAAY4wIYgAQyDQgBEC4YrwEYxwEYgAQyCAgCEAAYFhgeMggIAxAAGBYYHjIICAQQABgWGB4yDQgFEAAYhgMYgAQYigUyBggGEEUYPDIGCAcQRRg80gEINTYxNGowajeoAgiwAgHxBU99cljYLDpq8QVPfXJY2Cw6ag&sourceid=chrome&ie=UTF-8#lrd=0xabe2d89532e0f4df:0xac5620a884aef4a6,1,,,,',
  // Google rating shown in the static badge (was the Trustindex widget). Update when it changes.
  rating: '5.0',
  ratingYear: 2026,
  certifications: ['OSHA certified', 'UL508A Certified', 'NFPA 70E standards'],
};

export const sameAs = [business.facebook, business.youtube, business.googleMapsUrl];

/** lightGallery commercial licence key (needed for a closed-source client site). Empty = GPL notice. */
export const LIGHTGALLERY_LICENSE_KEY = '';

/** Cloudflare Turnstile site key (public). Forms get the invisible spam check when set; see worker/index.js. */
export const TURNSTILE_SITEKEY = '0x4AAAAAAG42nFiAtt1QacIn';

export type Service = { name: string; menuName: string; path: string; footer?: string };

/** Services, in menu order. `footer` = label in the footer list (only the four the original listed). */
export const services: Service[] = [
  { name: 'Electrical Engineering', menuName: 'Electrical Engineering', path: '/services/electrical-engineering/', footer: 'Electrical Engineering' },
  { name: 'PLC / HMI Programming', menuName: 'PLC/HMI Programming', path: '/services/plc-hmi-programming/', footer: 'PLC/HMI Programming' },
  { name: 'Preventative Maintenance Services', menuName: 'Preventive Maintenance', path: '/preventative-maintenance-services/' },
  { name: 'Troubleshooting / Support', menuName: 'Troubleshooting/Support', path: '/services/troubleshooting-support/', footer: 'Troubleshooting / Support' },
  { name: 'CAD Services', menuName: 'CAD Services', path: '/services/cad-services/', footer: 'CAD Services' },
  { name: 'PLC and HMI Data Collection Services', menuName: 'PLC & HMI Data Collection', path: '/plc-and-hmi-data-collection-services/' },
];

/** Footer service links, in the original order. */
export const footerServices = ['/services/electrical-engineering/', '/services/troubleshooting-support/', '/services/cad-services/', '/services/plc-hmi-programming/']
  .map((p) => services.find((s) => s.path === p)!);
