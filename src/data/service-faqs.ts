// FAQs added to each service page in the rebuild (not on the original site): visible FAQ section + FAQPage
// schema, both built from these lists. Answers only restate facts already on the site (certifications,
// platforms, 24/7 support, service area). Review them with the client before launch.
import type { FaqItem } from '../lib/schema';

const area =
  'We are based in Clinton, Iowa and serve manufacturers across the Quad Cities and eastern Iowa / western Illinois, including Davenport, Bettendorf, Moline, East Moline, Rock Island, Muscatine, Dubuque and Cedar Rapids.';

export const serviceFaqs: Record<string, FaqItem[]> = {
  'electrical-engineering': [
    {
      question: 'What electrical engineering services does Twilight Automation provide?',
      answer: '<p>We design and build custom control panels, integrate automation systems into your existing equipment, and modernize or retrofit older control panels with current technology.</p>',
    },
    {
      question: 'Are your control panels built to safety standards?',
      answer: '<p>Yes. We are OSHA certified, UL508A Certified, and utilize NFPA 70E standards, demonstrating our commitment to safety and quality.</p>',
    },
    {
      question: 'Can you upgrade an existing control panel instead of replacing it?',
      answer: '<p>Yes. We offer customized retrofitting solutions that upgrade your existing control panels with new technologies and features, a cost-effective approach that minimizes disruption to your operations.</p>',
    },
    { question: 'What areas do you serve?', answer: `<p>${area}</p>` },
  ],
  'plc-hmi-programming': [
    {
      question: 'Which PLC and HMI platforms do you program?',
      answer: '<p>We work with Studio 5000, RS Logix 5000, RS Logix 500, Factory Talk View Studio, Sysmac, Control Expert and Vijeo Designer, across Rockwell, Allen Bradley, Schneider Electric and Omron hardware.</p>',
    },
    {
      question: 'Can you edit or add to an existing PLC program?',
      answer: '<p>Yes. We modify and extend existing programs as well as writing new ones, and we provide full documentation so your team can maintain the system.</p>',
    },
    {
      question: 'Do you train our staff on new HMI screens and systems?',
      answer: '<p>Yes, we provide thorough training sessions for your team to ensure they are fully equipped to operate and maintain the new automation systems effectively.</p>',
    },
    { question: 'What areas do you serve?', answer: `<p>${area}</p>` },
  ],
  'cad-services': [
    {
      question: 'What CAD software do you use?',
      answer: '<p>We produce electrical drawings in AutoCad Electrical and Solid Works.</p>',
    },
    {
      question: 'Do you offer CAD services for existing installations?',
      answer: '<p>Yes, we offer CAD services for existing installations. Our experienced team can provide detailed CAD drawings to help with modifications, maintenance, or upgrades to your current setup.</p>',
    },
    {
      question: 'Will you keep our drawings up to date as equipment changes?',
      answer: '<p>Yes. We update drawings as your systems are modified so your documentation always matches what is installed.</p>',
    },
    { question: 'What areas do you serve?', answer: `<p>${area}</p>` },
  ],
  'troubleshooting-support': [
    {
      question: 'Is your troubleshooting and support available 24/7?',
      answer: '<p>Yes. Call <a href="tel:563-278-7896">563-278-7896</a> any time for emergency troubleshooting and support.</p>',
    },
    {
      question: 'What kinds of problems do you troubleshoot?',
      answer: '<p>We diagnose electrical and control system faults, identify and replace faulty components, and correct PLC and HMI program issues to get your equipment running again.</p>',
    },
    {
      question: 'Do you offer ongoing support after a repair?',
      answer: '<p>Yes, we provide comprehensive support and maintenance services to ensure your systems run smoothly and efficiently over time.</p>',
    },
    { question: 'What areas do you serve?', answer: `<p>${area}</p>` },
  ],
  'plc-and-hmi-data-collection-services': [
    {
      question: 'What data can you collect from our PLCs and HMIs?',
      answer: '<p>We collect the production and equipment data that matters to your operation, such as counts, cycle times, downtime and process values, and present it on screens your team can act on.</p>',
    },
    {
      question: 'Do we need new equipment to start collecting data?',
      answer: '<p>Not always. We design each data collection solution around your existing PLC and HMI systems and your process.</p>',
    },
    {
      question: 'How does data collection save money?',
      answer: '<p>Accurate, real-time performance data reduces waste by identifying inefficiencies, improves decision-making, and increases production visibility across shifts, lines and facilities.</p>',
    },
    { question: 'What areas do you serve?', answer: `<p>${area}</p>` },
  ],
  'preventative-maintenance-services': [
    {
      question: 'What does a preventative maintenance program include?',
      answer: '<p>Scheduled inspections and service of your electrical and control equipment, tailored to your operation, to catch problems before they cause unplanned downtime.</p>',
    },
    {
      question: 'Can the maintenance schedule fit around our production?',
      answer: '<p>Yes. We build flexible maintenance programs around your production schedule and equipment.</p>',
    },
    {
      question: 'What are the benefits of preventative maintenance?',
      answer: '<p>It reduces unplanned downtime and emergency repair costs, extends equipment lifespan, and improves safety by catching electrical and mechanical hazards early.</p>',
    },
    { question: 'What areas do you serve?', answer: `<p>${area}</p>` },
  ],
};
