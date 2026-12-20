// Target service areas (location pages). Order = order shown on /service-areas/ and in the footer.
// Each city page lives at /<slug>/ and is built from src/pages/[location].astro + the `intro`/`local` copy here.
// The copy is written for each city's own industrial character so every page is genuinely useful (not a
// doorway page). Keep claims general and verifiable: no client names, statistics, addresses or reviews.
export type City = {
  slug: string;
  name: string;
  state: 'IA' | 'IL';
  stateName: 'Iowa' | 'Illinois';
  county: string;
  wikipedia: string;
  geo: { latitude: number; longitude: number };
  /** Approximate drive from Clinton, IA (where the team is based). */
  drive: string;
  /** Meta description (max 160 characters). */
  description?: string;
  /** Italic line under the page <h1>. */
  subtitle?: string;
  /** Opening paragraph of the page (plain text). */
  intro?: string;
  /** "Why a local team" paragraphs (plain text). */
  local?: string[];
  /** Kinds of local industry the page lists (general, no company names). */
  industries?: string[];
  /** Slugs of nearby city pages to link to. */
  nearby?: string[];
  /** City FAQs, rendered with <Faq> and faqSchema(). Answers may contain HTML. */
  faqs?: { question: string; answer: string }[];
};

const link = {
  ee: '<a href="/services/electrical-engineering/">electrical engineering</a>',
  plc: '<a href="/services/plc-hmi-programming/">PLC / HMI programming</a>',
  support: '<a href="/services/troubleshooting-support/">troubleshooting and support</a>',
  cad: '<a href="/services/cad-services/">CAD services</a>',
  data: '<a href="/plc-and-hmi-data-collection-services/">PLC and HMI data collection services</a>',
  pm: '<a href="/preventative-maintenance-services/">preventative maintenance services</a>',
  phone: '<a href="tel:5632787896">563-278-7896</a>',
  email: '<a href="mailto:info@twilightautomation.com">info@twilightautomation.com</a>',
};

export const cities: City[] = [
  {
    slug: 'industrial-automation-davenport-ia', name: 'Davenport', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Davenport,_Iowa', geo: { latitude: 41.5236, longitude: -90.5776 }, drive: 'about 45 minutes',
    description: 'Industrial automation in Davenport, IA: PLC/HMI programming, control panel engineering, CAD drawings and 24/7 troubleshooting for Scott County plants.',
    subtitle: 'PLC programming, controls engineering and 24/7 support for Davenport plants.',
    intro: 'Davenport is the largest city in the Quad Cities and home to a broad mix of manufacturers, food processors, metal fabricators and distribution operations along the Mississippi River and the I-80, I-74 and I-280 corridors. Twilight Automation helps those plants design, program, document and maintain the control systems that keep their lines running.',
    local: [
      'Many Davenport facilities run equipment that has been added to and modified over the years, so the controls are often a mix of legacy and current platforms. We program in RS Logix 500 as well as RS Logix 5000 and Studio 5000, so we can support older Allen Bradley processors, add to existing logic and help plan a migration to newer hardware without losing what your operators depend on.',
      'Our team is based in Clinton, about 45 minutes up the river, so we can be on site in Davenport for startups, commissioning, scheduled shutdowns and breakdowns. Our troubleshooting and support line is available 24/7.',
      'Every project is handed over with full documentation: updated electrical drawings in AutoCad Electrical, commented PLC and HMI programs, and the panel and I/O information your maintenance team needs.',
    ],
    industries: ['Metal fabrication and heavy manufacturing', 'Food and beverage processing', 'Warehousing and distribution', 'Packaging and material handling'],
    nearby: ['industrial-automation-bettendorf-ia', 'industrial-automation-rock-island-il', 'industrial-automation-moline-il', 'industrial-automation-muscatine-ia'],
    faqs: [
      { question: 'Do you travel to Davenport for on-site work?', answer: `<p>Yes. Davenport is about 45 minutes from our home base in Clinton, so we can be on site for commissioning, upgrades, planned shutdowns and breakdowns. Our ${link.support} is available 24/7: call ${link.phone}.</p>` },
      { question: 'Can you work on older Allen Bradley PLCs in our plant?', answer: `<p>Yes. We program with RS Logix 500, RS Logix 5000 and Studio 5000, so we can support older Allen Bradley processors, add to existing logic and plan a staged move to newer hardware. Learn more about our ${link.plc}.</p>` },
      { question: 'Can you bring our electrical drawings up to date?', answer: `<p>Yes. Our ${link.cad} team updates electrical prints in AutoCad Electrical so your drawings reflect the system as it is today, and every project we complete comes with full documentation.</p>` },
    ],
  },
  {
    slug: 'industrial-automation-bettendorf-ia', name: 'Bettendorf', state: 'IA', stateName: 'Iowa', county: 'Scott County', wikipedia: 'https://en.wikipedia.org/wiki/Bettendorf,_Iowa', geo: { latitude: 41.5245, longitude: -90.5157 }, drive: 'about 40 minutes',
    description: 'Industrial automation for Bettendorf, IA manufacturers: control panel design, PLC/HMI programming, preventative maintenance and 24/7 support.',
    subtitle: 'Controls engineering and automation support for Bettendorf manufacturers.',
    intro: 'Bettendorf grew up as a manufacturing town: it takes its name from the Bettendorf brothers, whose axle and railroad-car works helped build the city in the early 1900s. Today its industrial parks and riverfront are home to manufacturers, fabricators and suppliers that depend on reliable controls. Twilight Automation provides the engineering, programming and support behind that equipment.',
    local: [
      'Bettendorf is about 40 minutes from our Clinton base, which makes it practical to schedule preventative maintenance visits, walk-downs before a shutdown, or a trip out when a machine goes down.',
      'For manufacturers and machine builders, we are UL508A certified, so the control panels we engineer are designed to the standard that many customers and inspectors expect, with complete drawings in AutoCad Electrical.',
      'Our electrical engineering follows NFPA 70E standards, and every panel, drawing set and program is documented so your own technicians can support it after we leave.',
    ],
    industries: ['Fabricated metal products', 'Machine building and OEM equipment', 'Plastics and packaging', 'Material handling and conveyors'],
    nearby: ['industrial-automation-davenport-ia', 'industrial-automation-moline-il', 'industrial-automation-east-moline-il', 'industrial-automation-clinton-ia'],
    faqs: [
      { question: 'How quickly can you get to a plant in Bettendorf?', answer: `<p>Bettendorf is roughly 40 minutes from Clinton. For a breakdown, call our 24/7 ${link.support} line at ${link.phone} and we will give you an honest estimate of when we can be on site.</p>` },
      { question: 'Do you design UL508A control panels?', answer: `<p>Yes. We are UL508A certified and design industrial control panels as part of our ${link.ee} services, with full drawings in AutoCad Electrical.</p>` },
      { question: 'Can you set up a preventative maintenance schedule for our equipment?', answer: `<p>Yes. Our ${link.pm} cover your control panels, PLCs, HMIs and electrical components on a schedule that fits your production calendar, so problems are found before they cause downtime.</p>` },
    ],
  },
  {
    slug: 'industrial-automation-moline-il', name: 'Moline', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/Moline,_Illinois', geo: { latitude: 41.5067, longitude: -90.5151 }, drive: 'about 45 minutes',
    description: 'Industrial automation in Moline, IL: PLC/HMI programming, electrical engineering, machine data collection and 24/7 troubleshooting for local plants.',
    subtitle: "Automation and controls support for Moline's manufacturing community.",
    intro: 'Moline has been a center of farm-equipment manufacturing since the mid-1800s, and that heritage still shapes the city: machine shops, fabricators and component suppliers work alongside larger manufacturers on the Illinois side of the Quad Cities. Twilight Automation works with plants like these on the controls that run their machines and lines.',
    local: [
      'Suppliers to larger manufacturers are often asked for production and quality data. Our PLC and HMI data collection services pull counts, cycle times, downtime and fault information out of the controls you already have, so you can see what is happening on the floor and report on it.',
      'We program Rockwell / Allen Bradley, Schneider Electric and Omron platforms, which matters in shops where machines from different builders sit side by side.',
      'Moline is about 45 minutes from our base in Clinton, and our troubleshooting and support line is available 24/7 when a machine stops.',
    ],
    industries: ['Agricultural and construction equipment supply chain', 'Precision machining and fabrication', 'Welding and assembly cells', 'Component and parts manufacturing'],
    nearby: ['industrial-automation-rock-island-il', 'industrial-automation-east-moline-il', 'industrial-automation-davenport-ia', 'industrial-automation-bettendorf-ia'],
    faqs: [
      { question: 'Do you serve plants on the Illinois side of the Quad Cities?', answer: '<p>Yes. We work in Moline, East Moline and Rock Island as well as on the Iowa side. Moline is about 45 minutes from our base in Clinton, Iowa.</p>' },
      { question: 'Can you collect production data from the machines in our shop?', answer: `<p>Yes. Our ${link.data} gather information such as counts, cycle times and downtime from your existing PLCs and HMIs, so you can make decisions based on real numbers.</p>` },
      { question: 'Our machines come from different builders. Can you support all of them?', answer: '<p>We work with Rockwell / Allen Bradley, Schneider Electric and Omron, using Studio 5000, RS Logix 5000 and 500, Factory Talk View Studio, Sysmac, Control Expert and Vijeo Designer. If you have another platform, call us and we will tell you honestly whether we can help.</p>' },
    ],
  },
  {
    slug: 'industrial-automation-east-moline-il', name: 'East Moline', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/East_Moline,_Illinois', geo: { latitude: 41.5009, longitude: -90.4443 }, drive: 'about 40 minutes',
    description: 'Industrial automation in East Moline, IL: PLC/HMI programming, control panel engineering, preventative maintenance and 24/7 support from a nearby team.',
    subtitle: 'Controls engineering and 24/7 support for East Moline manufacturers.',
    intro: "East Moline's economy has long been tied to agricultural equipment manufacturing, along with rail, riverfront industry and the suppliers that support them. Those operations rely on large, complex equipment where an unplanned stop is expensive. Twilight Automation helps East Moline plants keep that equipment running and improve it over time.",
    local: [
      'Heavy assembly and fabrication lines often depend on PLCs, drives and safety systems that were added in stages. We help untangle and document these systems, update their programs and make changes safely, following NFPA 70E standards.',
      'Our preventative maintenance services are built to catch the loose connections, worn components and overheating panels that lead to downtime, before they stop production.',
      'East Moline is about 40 minutes down the river from our base in Clinton, and our troubleshooting and support line is available 24/7.',
    ],
    industries: ['Agricultural equipment and components', 'Heavy fabrication and welding', 'Rail and transportation-related industry', 'Riverfront and bulk material handling'],
    nearby: ['industrial-automation-moline-il', 'industrial-automation-bettendorf-ia', 'industrial-automation-rock-island-il', 'industrial-automation-clinton-ia'],
    faqs: [
      { question: 'Is East Moline within your regular service area?', answer: '<p>Yes. East Moline is about 40 minutes from our base in Clinton, Iowa, and is one of the Quad Cities communities we serve for engineering, programming, maintenance and 24/7 troubleshooting.</p>' },
      { question: 'Can you document an older control system that has no drawings?', answer: `<p>Yes. Our ${link.cad} can produce a current set of electrical drawings in AutoCad Electrical, and we comment and document PLC and HMI programs, so your maintenance team has a complete, up-to-date record of the system.</p>` },
      { question: 'Do you follow electrical safety standards on site?', answer: '<p>Yes. We are OSHA certified and utilize NFPA 70E standards on every job.</p>' },
    ],
  },
  {
    slug: 'industrial-automation-rock-island-il', name: 'Rock Island', state: 'IL', stateName: 'Illinois', county: 'Rock Island County', wikipedia: 'https://en.wikipedia.org/wiki/Rock_Island,_Illinois', geo: { latitude: 41.5095, longitude: -90.5787 }, drive: 'about 50 minutes',
    description: 'Industrial automation in Rock Island, IL: PLC/HMI programming, electrical engineering, CAD drawings and 24/7 troubleshooting, with full documentation.',
    subtitle: 'Engineering, programming and documentation for Rock Island industry.',
    intro: 'Rock Island sits beside Rock Island Arsenal, the U.S. Army installation on Arsenal Island, and the area has a long history as a river and rail town. Its manufacturers, machine shops and suppliers form a varied industrial base where accurate drawings and well-documented controls matter. Twilight Automation provides both.',
    local: [
      'Manufacturers that supply larger customers, including government and defense supply chains, often face strict documentation requirements. We hand over full documentation on every project: AutoCad Electrical drawings, commented PLC and HMI programs, and the records your team needs for audits and future changes.',
      'Our CAD services cover AutoCad Electrical schematics and panel layouts as well as Solid Works models, useful when enclosures, layouts or mechanical components need to be designed or updated.',
      'Rock Island is about 50 minutes from our Clinton base, and we are available 24/7 for troubleshooting and support.',
    ],
    industries: ['Government and defense supply chain manufacturing', 'Machine shops and precision fabrication', 'River and rail logistics', 'Industrial maintenance and repair'],
    nearby: ['industrial-automation-moline-il', 'industrial-automation-davenport-ia', 'industrial-automation-east-moline-il', 'industrial-automation-muscatine-ia'],
    faqs: [
      { question: 'Do you serve manufacturers in Rock Island?', answer: `<p>Yes. Rock Island is about 50 minutes from our base in Clinton, Iowa. We provide ${link.ee}, ${link.plc}, ${link.cad}, preventative maintenance, data collection and 24/7 troubleshooting for Rock Island businesses.</p>` },
      { question: 'What documentation do we receive at the end of a project?', answer: '<p>Full documentation is part of every job: updated electrical drawings in AutoCad Electrical, commented copies of your PLC and HMI programs, and the information your maintenance team needs to support the system.</p>' },
      { question: 'Can you create 3D models as well as electrical schematics?', answer: `<p>Yes. Our ${link.cad} use AutoCad Electrical for schematics and panel layouts and Solid Works for 3D models.</p>` },
    ],
  },
  {
    slug: 'industrial-automation-clinton-ia', name: 'Clinton', state: 'IA', stateName: 'Iowa', county: 'Clinton County', wikipedia: 'https://en.wikipedia.org/wiki/Clinton,_Iowa', geo: { latitude: 41.8445, longitude: -90.1887 }, drive: 'right here at home',
    description: 'Industrial automation in Clinton, IA, our home base: PLC/HMI programming, electrical engineering, preventative maintenance and 24/7 local support.',
    subtitle: 'Our home base: automation and controls support for Clinton County industry.',
    intro: "Clinton is home for Twilight Automation. The city's industry runs along the Mississippi River, where corn processing, chemical and manufacturing plants depend on continuous processes, and an unplanned stop can mean lost product as well as lost time. We know that kind of equipment, and we are right here in town.",
    local: [
      'Process plants run around the clock, so support has to as well. Our troubleshooting and support is available 24/7, and in Clinton we are close enough to be on site quickly when something goes wrong.',
      'Continuous processes generate a lot of data. Our PLC and HMI data collection services help Clinton plants capture process values, alarms and production information from the controls they already have.',
      'Planned outages are the best time to upgrade controls. We plan, program and document changes ahead of a shutdown so the work fits the outage window, and we carry out preventative maintenance on the panels and components you can only reach when the line is down.',
    ],
    industries: ['Corn and grain processing', 'Chemical and bio-based products', 'Manufacturing and fabrication', 'Rail and river logistics'],
    nearby: ['industrial-automation-bettendorf-ia', 'industrial-automation-davenport-ia', 'industrial-automation-east-moline-il', 'industrial-automation-dubuque-ia'],
    faqs: [
      { question: 'Where is Twilight Automation based?', answer: `<p>We are based in Clinton, Iowa, and serve manufacturers and processors across Clinton County, the Quad Cities, Dubuque, Cedar Rapids and Muscatine. We work at your facility: call ${link.phone} or email ${link.email} to set up a visit.</p>` },
      { question: 'Can you help during a planned plant shutdown?', answer: '<p>Yes. We prepare engineering, programming and drawings before the outage, work on site during it, and hand over updated documentation afterward.</p>' },
      { question: 'Do you offer 24/7 emergency support in Clinton?', answer: `<p>Yes. Our ${link.support} is available 24/7. Call ${link.phone}.</p>` },
    ],
  },
  {
    slug: 'industrial-automation-dubuque-ia', name: 'Dubuque', state: 'IA', stateName: 'Iowa', county: 'Dubuque County', wikipedia: 'https://en.wikipedia.org/wiki/Dubuque,_Iowa', geo: { latitude: 42.5006, longitude: -90.6646 }, drive: 'about 1 hour 15 minutes',
    description: 'Industrial automation in Dubuque, IA: PLC/HMI programming, control panel engineering, CAD services and preventative maintenance for local manufacturers.',
    subtitle: 'Controls engineering and automation support for Dubuque manufacturers.',
    intro: "Dubuque, Iowa's oldest city, has a long-established manufacturing base, including heavy equipment, metal fabrication and food processing, along with a working port on the Mississippi River. Twilight Automation provides electrical engineering, PLC and HMI programming and maintenance support for plants across the Dubuque area.",
    local: [
      'At about an hour and 15 minutes from our Clinton base, Dubuque projects are planned around scheduled visits: engineering, programming and drawings are done ahead of time, then installation, commissioning and startup happen on site.',
      'Scheduled preventative maintenance is a good fit for Dubuque plants without a full-time controls engineer on staff: we inspect and service PLCs, HMIs and control panels on a regular schedule.',
      'When something does fail, our troubleshooting and support line is available 24/7.',
    ],
    industries: ['Construction and heavy equipment manufacturing', 'Metal fabrication', 'Food processing', 'River port and logistics operations'],
    nearby: ['industrial-automation-clinton-ia', 'industrial-automation-cedar-rapids-ia', 'industrial-automation-davenport-ia'],
    faqs: [
      { question: 'Do you serve Dubuque from Clinton?', answer: '<p>Yes. Dubuque is about an hour and 15 minutes from our base in Clinton, Iowa, and we serve manufacturers throughout the Dubuque area.</p>' },
      { question: 'How do you keep downtime low on a Dubuque project?', answer: '<p>We do as much engineering, programming and drawing work as possible before we arrive, so time on site is focused on installation, testing and startup. Afterward you receive full documentation.</p>' },
      { question: 'Do you support Omron and Schneider Electric systems as well as Allen Bradley?', answer: `<p>Yes. We use Sysmac for Omron, Control Expert and Vijeo Designer for Schneider Electric, and Studio 5000, RS Logix and Factory Talk View Studio for Rockwell / Allen Bradley. See our ${link.plc}.</p>` },
    ],
  },
  {
    slug: 'industrial-automation-cedar-rapids-ia', name: 'Cedar Rapids', state: 'IA', stateName: 'Iowa', county: 'Linn County', wikipedia: 'https://en.wikipedia.org/wiki/Cedar_Rapids,_Iowa', geo: { latitude: 41.9779, longitude: -91.6656 }, drive: 'about 1 hour 45 minutes',
    description: 'Industrial automation in Cedar Rapids, IA: PLC/HMI programming, process data collection, electrical engineering and maintenance for food and grain plants.',
    subtitle: 'Automation and controls support for Cedar Rapids food and grain processors.',
    intro: 'Cedar Rapids is one of the Midwest\'s major centers for food and grain processing, with corn milling, cereal and ingredient plants alongside manufacturing and electronics companies. These are process-heavy operations where reliable controls and good data make a direct difference to output. Twilight Automation supports Cedar Rapids plants with engineering, programming and maintenance.',
    local: [
      'Food and grain processing lines depend on clear HMI screens and alarms, so operators can see what is happening and react quickly. We build and modify HMI applications in Factory Talk View Studio, Vijeo Designer and Sysmac, and tie them to clean, well-commented PLC logic.',
      'Our PLC and HMI data collection services help process plants capture the production and downtime information they need for continuous improvement, using the controls already in place.',
      'Cedar Rapids is about an hour and 45 minutes from our Clinton base, so we plan visits around your production schedule. Our troubleshooting and support line is available 24/7.',
    ],
    industries: ['Corn and grain milling', 'Food and ingredient processing', 'Packaging lines', 'Manufacturing and electronics assembly'],
    nearby: ['industrial-automation-dubuque-ia', 'industrial-automation-muscatine-ia', 'industrial-automation-davenport-ia'],
    faqs: [
      { question: 'Do you travel to Cedar Rapids?', answer: '<p>Yes. Cedar Rapids is about an hour and 45 minutes from our base in Clinton, Iowa. We schedule visits around your production plan and prepare as much as possible before we arrive.</p>' },
      { question: 'Can you improve the HMI screens on our processing line?', answer: `<p>Yes. Our ${link.plc} services include new and modified HMI applications in Factory Talk View Studio, Vijeo Designer and Sysmac, with clearer screens, alarms and navigation for your operators.</p>` },
      { question: 'Can you help us track downtime on our lines?', answer: `<p>Yes. Our ${link.data} collect downtime, production and alarm information from your existing PLCs and HMIs, so you can see where time is being lost.</p>` },
    ],
  },
  {
    slug: 'industrial-automation-muscatine-ia', name: 'Muscatine', state: 'IA', stateName: 'Iowa', county: 'Muscatine County', wikipedia: 'https://en.wikipedia.org/wiki/Muscatine,_Iowa', geo: { latitude: 41.4245, longitude: -91.0432 }, drive: 'about 1 hour 15 minutes',
    description: 'Industrial automation in Muscatine, IA: electrical engineering, PLC/HMI programming, CAD services and 24/7 troubleshooting for Muscatine manufacturers.',
    subtitle: "Controls engineering and 24/7 support for Muscatine's river-town industry.",
    intro: "Muscatine was once known as the \"Pearl Button Capital of the World,\" and the city has kept its manufacturing roots: its riverfront and industrial areas are home to office-furniture and metal-products manufacturing, grain processing, and chemical and plastics plants. Twilight Automation helps Muscatine operations engineer, program and maintain their control systems.",
    local: [
      "Muscatine's mix of discrete assembly lines and continuous process plants needs a controls partner comfortable with both. We handle machine-level PLC and HMI programming as well as panel design and electrical engineering for process equipment.",
      'We are OSHA certified and UL508A certified and utilize NFPA 70E standards, so panels and modifications are designed with safety and compliance in mind.',
      'Muscatine is about an hour and 15 minutes from our Clinton base, and our troubleshooting and support line is available 24/7.',
    ],
    industries: ['Office furniture and metal products manufacturing', 'Grain processing', 'Chemical and plastics production', 'Assembly and packaging lines'],
    nearby: ['industrial-automation-davenport-ia', 'industrial-automation-rock-island-il', 'industrial-automation-cedar-rapids-ia', 'industrial-automation-clinton-ia'],
    faqs: [
      { question: 'Do you serve Muscatine and Muscatine County?', answer: '<p>Yes. Muscatine is about an hour and 15 minutes from our base in Clinton, Iowa, and we serve manufacturers and processors throughout the area.</p>' },
      { question: 'Can you work on both assembly lines and process equipment?', answer: `<p>Yes. We program PLCs and HMIs for machines and assembly lines and provide ${link.ee} for process equipment and control panels.</p>` },
      { question: 'Do you provide drawings for control panel changes?', answer: `<p>Yes. Our ${link.cad} provide AutoCad Electrical drawings for new panels and modifications, and full documentation is included with every project.</p>` },
    ],
  },
];
