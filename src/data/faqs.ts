// FAQ content. The visible FAQ sections and the FAQPage schema are both built from these lists.
import type { FaqItem } from '../lib/schema';

/** Home page, left column (original order). */
export const homeFaqsLeft: FaqItem[] = [
  {
    question: 'What services do you offer in electrical automation?',
    answer: '<p>We provide comprehensive automation solutions, including system design, PLC programming, and ongoing maintenance for all your electrical needs.</p>',
  },
  {
    question: 'How can electrical automation benefit my business?',
    answer: '<p>Automation improves efficiency, reduces operational costs, and enhances productivity by automating routine processes and ensuring reliable system performance.</p>',
  },
  {
    question: 'Do you offer support after installation?',
    answer: '<p>Yes, we offer robust support services, including troubleshooting, upgrades, and 24/7 assistance to ensure your systems run smoothly.</p>',
  },
  {
    question: 'Can you customize solutions for my specific industry?',
    answer: '<p>Absolutely! We tailor our services to meet the unique requirements of various industries, ensuring optimal results for your specific business needs.</p>',
  },
  {
    question: 'Is employee training included with your services?',
    answer: '<p>Yes, we provide thorough training sessions for your team to ensure they are fully equipped to operate and maintain the new automation systems effectively.</p>',
  },
  {
    question: 'What automation software and hardware are you certified for?',
    answer:
      '<p><strong>Automation</strong></p><ul><li>Rockwell</li><li>Allen Bradley</li><li>Schneider Electric</li><li>Omron</li></ul>' +
      '<p><strong>CAD</strong></p><ul><li>AutoCad Electrical</li><li>Solid Works</li></ul>' +
      '<p><strong>PLC / HMI</strong></p><ul><li>Studio 5000</li><li>RS Logix 5000</li><li>RS Logix 500</li><li>Factory Talk View Studio</li><li>Sysmac</li><li>Control Expert</li><li>Vijeo Designer</li></ul>',
  },
];

/** Home page, right column (original order). */
export const homeFaqsRight: FaqItem[] = [
  {
    question: 'What types of electrical automation services do you offer?',
    answer: '<p>We specialize in process automation, control system upgrades, and custom automation solutions tailored to your industrial needs.</p>',
  },
  {
    question: 'How can automation improve my business efficiency?',
    answer: '<p>Automation can reduce manual errors, increase production speeds, and enhance overall operational efficiency, leading to cost savings and improved safety.</p>',
  },
  {
    question: 'Do you offer ongoing support and maintenance for your systems?',
    answer: '<p>Yes, we provide comprehensive support and maintenance services to ensure your systems run smoothly and efficiently over time.</p>',
  },
  {
    question: 'Do you offer CAD services for existing installations?',
    answer: '<p>Yes, we offer CAD services for existing installations. Our experienced team can provide detailed CAD drawings to help with modifications, maintenance, or upgrades to your current setup.</p>',
  },
  {
    question: 'Do You Provide Full Documentation?',
    answer: '<p>Yes! This sets Twilight Automation out from the crowd. We provide our customers with full documentation, notes, and guides to help with maintenance and sustainment of the equipment.</p>',
  },
];
