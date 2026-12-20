// Content of the six service pages, extracted word for word from the original site. All six used the same
// Breakdance template, rebuilt as src/components/sections/ServicePage.astro. HTML strings are trusted
// (written here), rendered with set:html. Every "Contact Us Today"-style button opens the quote popup.
import type { IconName } from '../components/ui/Icon.astro';

export interface AccordionItem { title: string; content: string }
export interface ServicePageData {
  slug: string;
  path: string;
  /** Breadcrumb shows "Services" between Home and the page. */
  underServices: boolean;
  title: string;
  subtitle: string;
  intro: { title: string; tagline?: string; content: string };
  splits: { title: string; content: string }[];
  panels: { title: string; content: string; accordion: AccordionItem[]; button: string; imageAlt: string };
  advances: { title: string; content: string; checks: string[]; imageAlt: string };
  modernize: { title: string; content: string; accordion: AccordionItem[]; button: string; imageAlt: string };
  expertise: { title: string; content: string; button: string; logoAlt: string; imageAlt: string; accordion: AccordionItem[]; accordionButton?: string };
  commitment: {
    title: string; content: string; button: string; imageAlt: string;
    boxes: { icon: IconName; title: string; content: string; button: string | null }[];
  };
  cta: { title: string; content: string; button: string };
}

const pages: ServicePageData[] = [
  {
    "slug": "electrical-engineering",
    "title": "Electrical Engineering",
    "subtitle": "Redefining Electrical Engineering for the Future",
    "intro": {
      "title": "Electrical Engineering Expertise",
      "content": "<p>Twilight Automation leads the charge in reshaping the landscape of commercial engineering. We don't just deliver solutions; we architect a bold future where groundbreaking efficiency, unwavering reliability, and cutting-edge technology unite. Our systems transcend effectiveness, setting a new benchmark in revolutionary engineering excellence.</p>"
    },
    "splits": [
      {
        "title": "Powering Your Future Through Innovative Solutions",
        "content": "<p>We understand that the heart of modern industry lies in its electrical systems. This understanding drives our passion for delivering electrical engineering services that are not merely functional but are transformative. Our team of experts brings together a unique blend of deep technical knowledge, creative problem-solving, and a commitment to excellence that sets us apart in the field of electrical engineering.</p>"
      },
      {
        "title": "Custom Automation Design Tailored To You",
        "content": "<p>Our services go beyond the ordinary by designing and implementing state-of-the-art control panels and seamlessly integrating intricate automation systems. We pride ourselves on crafting bespoke solutions, tailored precisely to each client’s distinct needs. With an unwavering commitment to excellence, every project we embark on is designed to boost efficiency, elevate functionality, and guarantee enduring reliability, setting new standards in the industry.</p>"
      }
    ],
    "panels": {
      "title": "Control Panels to Your Unique Industrial Needs",
      "content": "<p>At Twilight Automation, our approach to electrical engineering centers around delivering customized control panel solutions that precisely align with your specific industrial requirements. This personalization is the cornerstone of our service philosophy.</p>",
      "accordion": [
        {
          "title": "Designing for Efficiency and Innovation:",
          "content": "<p>Our design process begins with an in-depth understanding of your operational environment. We consider every variable – from spatial constraints to energy efficiency needs- ensuring that our control panel solution is innovative and perfectly suited to your operational needs. Using advanced design software and drawing from a wealth of industry experience, our team creates control panel layouts that are technically sound, aesthetically pleasing, and ergonomically efficient.</p>"
        },
        {
          "title": "Implementation and Integration:",
          "content": "<p>Once the design is finalized, our skilled engineers and technicians take over. They bring the design to life, focusing on meticulous implementation and seamless integration into your existing systems. This process is critical in ensuring that the control panel operates harmoniously with your other systems, enhancing overall functionality and efficiency.</p>"
        },
        {
          "title": "Advanced Technologies and Features:",
          "content": "<p>Our control panels are equipped with the latest technologies and features. We incorporate smart monitoring systems, energy-efficient components, and user-friendly interfaces. These advanced features make your control panels more effective and future-proof, ensuring they remain relevant and efficient as technology evolves.</p>"
        },
        {
          "title": "Safety and Compliance:",
          "content": "<p>In every control panel solution we develop, safety and compliance are paramount. We adhere to strict industry standards and regulations, ensuring that every control panel is not just effective but also safe to operate. Our commitment to safety is unwavering, reflected in the quality and reliability of our solutions.</p>"
        }
      ],
      "button": "Contact Us Today",
      "imageAlt": "Industrial Automation electrical panel."
    },
    "advances": {
      "title": "Embracing Technological Advancements for Superior Performance",
      "content": "<p>Technology constantly advances, and staying ahead is critical for industrial success. At Twilight Automation, we specialize in modernizing control panels to keep pace with these technological advancements, ensuring that your systems are current and future-ready.</p>",
      "checks": [
        "Boost productivity",
        "Reduces operational costs",
        "Improves safety and reliability."
      ],
      "imageAlt": "Worker installing a controller in an electrical panel."
    },
    "modernize": {
      "title": "Innovative Elecrical Engineering Automation Solutions",
      "content": "",
      "accordion": [
        {
          "title": "Integration of Cutting-Edge Technologies:",
          "content": "<p>Our focus is on integrating the latest advancements in control panel technology. This includes the adoption of IoT (Internet of Things) capabilities, advanced data analytics, and wireless control systems. These technologies enhance the functionality, accessibility, and efficiency of your control panels, allowing for real-time monitoring, predictive maintenance, and remote management.</p>"
        },
        {
          "title": "Upgrading for Efficiency and Sustainability:",
          "content": "<p>Modernization isn’t just about technology; it’s also about efficiency and sustainability. Our team works to upgrade your control panels to be more energy-efficient, reducing operational costs and contributing to a greener footprint. We achieve this through energy-efficient components, smart energy management systems, and sustainable materials.</p>"
        },
        {
          "title": "Customized Retrofitting Solutions:",
          "content": "<p>We understand that completely replacing a control panel is only sometimes feasible. That’s why we offer customized retrofitting solutions that allow you to upgrade your existing control panels with new technologies and features. This cost-effective approach minimizes disruption to your operations while still significantly improving functionality and performance.</p>"
        }
      ],
      "button": "Contact Us Today",
      "imageAlt": "Electrical Box"
    },
    "expertise": {
      "title": "Control Panels to Your Unique Industrial Needs",
      "content": "<p>Our deep industry knowledge and expertise are at the core of Twilight Automation’s success. Our team comprises seasoned professionals with extensive experience in electrical engineering, each committed to staying at the forefront of technological advancements and industry trends.</p>",
      "button": "Contact Us Today",
      "logoAlt": "Twilight Automation Secondary Logo",
      "imageAlt": "closeup of electrical panel controllers",
      "accordion": [
        {
          "title": "A Team of Seasoned Professionals",
          "content": "<p>Our engineers and technicians are skilled in their respective fields and lifelong learners, continuously updating their knowledge and skills. This commitment to professional growth ensures that we can tackle even the most complex challenges, bringing unparalleled expertise and insight into the industry.</p>"
        },
        {
          "title": "Staying Ahead with Continuous Learning",
          "content": "<p>Our engineers and technicians are skilled in their respective fields and lifelong learners, continuously updating their knowledge and skills. This commitment to professional growth ensures that we can tackle even the most complex challenges, bringing unparalleled expertise and insight into the industry.</p>"
        },
        {
          "title": "Customized Training and Development",
          "content": "<p>Our engineers and technicians are skilled in their respective fields and lifelong learners, continuously updating their knowledge and skills. This commitment to professional growth ensures that we can tackle even the most complex challenges, bringing unparalleled expertise and insight into the industry.</p>"
        },
        {
          "title": "Collaboration with Industry Experts",
          "content": "<p>Our engineers and technicians are skilled in their respective fields and lifelong learners, continuously updating their knowledge and skills. This commitment to professional growth ensures that we can tackle even the most complex challenges, bringing unparalleled expertise and insight into the industry.</p>"
        }
      ]
    },
    "commitment": {
      "title": "Advancing Industrial Standards with Dedication and Precision",
      "content": "<p>A profound commitment to excellence and client success underpins Twilight Automation’s journey in every project. Our role extends beyond merely providing services; we see ourselves as key partners in our client’s journey toward achieving their industrial goals.</p>",
      "button": "Contact Us Today",
      "imageAlt": "Electrical Panel",
      "boxes": [
        {
          "icon": "shield-check",
          "title": "Quality Assurance – A Promise Delivered",
          "content": "<p>Our promise of quality is not just a claim; it’s a commitment we uphold in every aspect of our work. From the initial consultation to the final delivery, every process is marked by a strict adherence to quality standards. Our quality assurance protocols ensure that every solution we deliver is tested, reliable, and ready to meet the demands of your business.</p>",
          "button": "Contact Us Today"
        },
        {
          "icon": "chart-line",
          "title": "Client-Centric Approach – Your Success, Our Priority",
          "content": "<p>At Twilight Automation, every project is an opportunity to add value to our clients’ operations. Our client-centric approach means we listen intently, understand deeply, and respond thoughtfully. We tailor our solutions not just to solve problems but to enhance operational efficiency, productivity, and profitability for our clients.</p>",
          "button": "Contact Us Today"
        }
      ]
    },
    "cta": {
      "title": "Contact Us Today",
      "content": "<p>Experience the Twilight Automation difference today. Get in touch with us to learn more about our electrical engineering services and discover how we can help you improve your business operations.</p>",
      "button": "Contact Us Today"
    },
    "path": "/services/electrical-engineering/",
    "underServices": true
  },
  {
    "slug": "plc-hmi-programming",
    "title": "PLC / HMI Programming",
    "subtitle": "",
    "intro": {
      "title": "Seamless PLC & HMI Programming and Integration",
      "content": "<p>Our cutting-edge PLC and HMI integration services ensure your operations are streamlined and efficient. We bring together the power of PLCs and user-friendly HMI interfaces to enhance automation processes, reduce downtime, and boost productivity. Trust our expertise to modernize your industrial controls and elevate your business performance.</p>",
      "tagline": "Optimizing automated systems for peak performance."
    },
    "splits": [
      {
        "title": "Expert PLC & HMI Programming",
        "content": "<p>Twilight Automation specializes in providing top-notch PLC and HMI programming services, ensuring seamless integration and automation for your systems. Our team of experts leverages state-of-the-art technology to deliver efficient, reliable, and customized solutions tailored to meet your specific needs.</p>"
      },
      {
        "title": "Automation Solutions To Increase Productivity",
        "content": "<p>Discover our specialized PLC and HMI programming services that enhance automation and streamline operations. Our experienced team ensures precise control solutions tailored to your specific industry needs.</p>"
      }
    ],
    "panels": {
      "title": "Elevate Your Business with Custom PLC & HMI Solutions",
      "content": "<p>Our team excels in crafting personalized PLC and HMI programming tailored to your business needs, improving efficiency and innovation. Let's optimize your operations with bespoke solutions.</p>",
      "accordion": [
        {
          "title": "Why Choose Us?",
          "content": "<p>We provide versatile and customized programming solutions that cater specifically to your industry requirements, ensuring you stand out.</p>"
        },
        {
          "title": "Expertise and Innovation",
          "content": "<p>Our expertise in PLC and HMI programming allows us to create cutting-edge solutions designed to keep your business at the forefront of technology.</p>"
        },
        {
          "title": "Proven Track Record",
          "content": "<p>With numerous successful projects, our track record speaks for itself. We focus on delivering high-quality programming that drives results.</p>"
        },
        {
          "title": "Commitment to Quality",
          "content": "<p>Our commitment is to provide top-notch services that meet the unique demands of your business, ensuring seamless integration and performance.</p>"
        }
      ],
      "button": "Get Started Today",
      "imageAlt": "Industrial Automation electrical panel."
    },
    "advances": {
      "title": "Customized PLC & HMI Solutions",
      "content": "<p>Our deep-rooted approach to PLC and HMI programming revolves around understanding your unique business needs. By delving into your operations and objectives, we customize and optimize automation processes to ensure they meet and exceed your expectations.</p>",
      "checks": [
        "Enhanced Production Efficiency",
        "Improved System Reliability",
        "Complex Process Integration"
      ],
      "imageAlt": "Worker installing a controller in an electrical panel."
    },
    "modernize": {
      "title": "Precision in Automation",
      "content": "",
      "accordion": [
        {
          "title": "Detailed Business Analysis",
          "content": "<p>We conduct thorough analyses of your business operations, focusing on your specific processes and goals to tailor solutions that work seamlessly within your existing system.</p>"
        },
        {
          "title": "Coded to Perfection",
          "content": "<p>Every solution is meticulously coded and customized to ensure that your automation needs are met with precision, enhancing both efficiency and performance.</p>"
        },
        {
          "title": "Seamless Integration",
          "content": "<p>Our solutions are designed to integrate smoothly with your current processes, facilitating effortless transitions and minimizing downtime.</p>"
        }
      ],
      "button": "Contact Us Today",
      "imageAlt": "Electrical Box"
    },
    "expertise": {
      "title": "Seamless System Harmony",
      "content": "<p>Twilight Automation specializes in crafting unified systems through the seamless integration of diverse PLC and HMI elements. Our expertise ensures that each component harmonizes perfectly, leading to robust and efficient automated solutions.</p>",
      "button": "Discover More",
      "logoAlt": "Twilight Automation Secondary Logo",
      "imageAlt": "closeup of electrical panel controllers",
      "accordion": [
        {
          "title": "Streamlining Workflows for Operational Excellence",
          "content": "<p>We aim to streamline your operational processes, making them smarter and more efficient. By harmonizing different components, we optimize the entire workflow, resulting in systems that are not just technically advanced but also more intuitive and user-friendly. This streamlined approach improves productivity, better resource management, and enhanced operational efficiency.</p>"
        },
        {
          "title": "Enhancing Communication Protocols",
          "content": "<p>A key aspect of our integration process is the enhancement of communication protocols. We develop solutions that facilitate efficient communication between different parts of the system, ensuring that data transfer and system commands occur smoothly and without interruption. This approach improves operational efficiency and significantly reduces the likelihood of errors. Learn How</p>"
        },
        {
          "title": "Our Integration Approach",
          "content": "<p>Twilight Automation meticulously harmonizes various automation components, ensuring they work together as a cohesive system for maximum efficiency.</p>"
        },
        {
          "title": "Bridging Technological Gaps",
          "content": "<p>Our expertise in PLC and HMI programming allows us to bridge gaps between disparate systems and technologies. We focus on creating a harmonious interaction between various components, ensuring they work together seamlessly. This integration is crucial for optimizing workflow, reducing redundancies, and enhancing overall system performance.</p>"
        }
      ]
    },
    "commitment": {
      "title": "Empowering Businesses with Advanced Automation",
      "content": "<p>At Twilight Automation, we recognize the transformative power of effective automation. Our expertise in PLC and HMI programming services automates processes to elevate your business's operational capabilities to unprecedented levels, fostering growth in the dynamic industrial age.</p>",
      "button": "Get A Quote",
      "imageAlt": "Electrical Panel",
      "boxes": [
        {
          "icon": "shield-check",
          "title": "PLC Programming",
          "content": "<p>Tailored PLC solutions that streamline your workflows, enhance productivity, and drive efficiency across all operational processes.</p>",
          "button": "Contact Us Today"
        },
        {
          "icon": "chart-line",
          "title": "HMI Solutions",
          "content": "<p>Intuitive HMI designs that offer real-time data access and control, ensuring seamless integration into existing systems for improved decision-making.</p>",
          "button": "Contact Us Today"
        }
      ]
    },
    "cta": {
      "title": "Call Us Today to Get Started",
      "content": "<p>Discover the unmatched expertise of Twilight Automation today. Reach out to us to explore our cutting-edge electrical engineering solutions and uncover how we can revolutionize your business operations. Let us illuminate the path to your success!</p>",
      "button": "Contact Us Today"
    },
    "path": "/services/plc-hmi-programming/",
    "underServices": true
  },
  {
    "slug": "cad-services",
    "title": "CAD Services",
    "subtitle": "Beyond Traditional CAD: A New Era of Electrical Drawings",
    "intro": {
      "title": "Advanced CAD Services for Cutting-Edge Innovation",
      "content": "<p>At Twilight Automation, our CAD electrical drawing service is designed to tackle the complexities of modern electrical systems with precision and expertise. Our team is equipped to provide comprehensive diagnostics and innovative solutions, ensuring that even the most intricate challenges are resolved efficiently. Leveraging our extensive knowledge and experience, we deliver detailed and accurate electrical drawings that facilitate seamless integration and optimal performance in your projects.</p>",
      "tagline": "Comprehensive Diagnostics and Resolutions for Electrical System Challenges"
    },
    "splits": [
      {
        "title": "Expert CAD Electrical Drawing Services",
        "content": "<p>Our specialized CAD electrical drawing services offer precision and clarity in delivering top-quality schematics. Whether it's for large-scale commercial projects or small residential designs, we tailor every drawing to your specifications, ensuring accuracy and compliance with industry standards.</p>"
      },
      {
        "title": "Why Choose Our Team",
        "content": "<p>With extensive experience in electrical CAD design, our team ensures meticulous attention to detail and swift turnarounds. We employ the latest CAD software to deliver high-quality drawings that improve project efficiency and accuracy.</p>"
      }
    ],
    "panels": {
      "title": "Precision and Accuracy: The Hallmarks of Our CAD Services",
      "content": "<p>At Twilight Automation, our CAD services are defined by an uncompromising commitment to precision. This dedication is evident in every electrical drawing we produce, ensuring unparalleled accuracy and detail.</p>",
      "accordion": [
        {
          "title": "Meticulous Design Process",
          "content": "<p>Our team approaches each project with a meticulous eye for detail. Every line, symbol, and notation is carefully considered and executed from the initial stages of design. This meticulousness guarantees that the electrical drawings we provide are accurate and comprehensive, leaving no aspect of your electrical system to ambiguity.</p>"
        },
        {
          "title": "Adherence to Standards and Best Practices",
          "content": "<p>In a field where precision is paramount, adherence to current standards and best practices is crucial. Our team stays abreast of the latest developments in CAD technology and electrical design standards, ensuring that every drawing we deliver is aligned with industry norms and regulations. This adherence ensures that our designs are reliable, safe, and compliant.</p>"
        },
        {
          "title": "Enhancing Project Outcomes",
          "content": "<p>Our attention to detail in CAD services doesn’t just result in accurate drawings; it enhances the overall outcome of your projects. With clear, detailed, and precise electrical drawings, your team can confidently execute projects, reducing the likelihood of errors and rework, thereby saving time and resources.</p>"
        },
        {
          "title": "Utilizing Latest Industry Standards and Trends",
          "content": "<p>Our CAD drawing service ensures top-notch results by adhering to industry standards and keeping up with the latest trends. Our dedicated support team is here to assist with any inquiries, providing expertise and guidance every step of the way. Discover how our innovative approach can benefit your project and elevate your designs.</p>"
        }
      ],
      "button": "Contact Us Today",
      "imageAlt": "Industrial Automation electrical panel."
    },
    "advances": {
      "title": "Precision CAD Drawing Services",
      "content": "<p>Our team of experts specializes in delivering CAD drawing services tailored to the needs of electrical automation projects, ensuring precision and reliability every step of the way. We offer comprehensive support and redlining services, ensuring that your project documents remain up-to-date, accurate, and aligned with your evolving needs.</p>",
      "checks": [
        "Detailed Schematics",
        "Expert Consultation",
        "Custom Solutions"
      ],
      "imageAlt": "Worker installing a controller in an electrical panel."
    },
    "modernize": {
      "title": "Our Approach",
      "content": "",
      "accordion": [
        {
          "title": "Redlining for Precision and Relevance",
          "content": "<p>Redlining is a critical process in CAD services, allowing for the incorporation of changes and updates into existing drawings. Our skilled team adeptly handles the complexities of redlining, ensuring that every modification is integrated seamlessly. This process is vital for maintaining the relevance of your drawings, reflecting any changes in design, standards, or functionality.</p>"
        },
        {
          "title": "Seamless Integration of Updates and Modifications",
          "content": "<p>Whether it’s updating legacy designs or making modifications to adapt to new requirements, our team integrates these changes effortlessly into your existing drawings. We ensure that your documentation remains current, reflecting the latest design developments and compliance standards.</p>"
        },
        {
          "title": "Navigating the Intricacies of CAD Updates",
          "content": "<p>The process of updating CAD drawings involves intricate work that requires a keen eye for detail and a deep understanding of engineering principles. Our team’s expertise allows us to navigate these intricacies with ease, ensuring that every change is made with precision and accuracy.</p>"
        },
        {
          "title": "Ongoing Support and Collaboration",
          "content": "<p>Our commitment to our clients extends beyond the delivery of initial drawings. We provide ongoing support and collaboration, working closely with you to ensure that your CAD documentation continues to meet your project’s evolving needs. We aim to build long-term relationships with our clients, serving as a reliable and responsive partner in all your design endeavors.</p>"
        }
      ],
      "button": "Learn More",
      "imageAlt": "Electrical Box"
    },
    "expertise": {
      "title": "Adapting to Change with Precision and Ease in CAD Design",
      "content": "<p>In the world of CAD services, the ability to adapt to change is as crucial as the initial design. At Twilight Automation, we excel in seamlessly integrating changes, ensuring your drawings are always up-to-date and reflect the latest project requirements.</p>",
      "button": "Get Support Today",
      "logoAlt": "Twilight Automation Secondary Logo",
      "imageAlt": "closeup of electrical panel controllers",
      "accordionButton": "Get Support Today",
      "accordion": [
        {
          "title": "Maintaining Consistency and Clarity",
          "content": "<p>Integrating changes into existing drawings requires a careful balance of maintaining consistency with the original design while clearly delineating new modifications. Our approach ensures that updates are integrated smoothly, maintaining the integrity of the overall design while clearly marking new additions for easy identification.</p>"
        },
        {
          "title": "Utilizing Advanced CAD Tools",
          "content": "<p>Leveraging advanced CAD tools and software, we can implement changes in a manner that is both accurate and visually clear. These tools allow for greater precision in modifications, ensuring that each change is perfectly aligned with the project’s specifications and goals.</p>"
        },
        {
          "title": "Collaborative Approach with Clients",
          "content": "<p>We believe in a collaborative approach to CAD design, working closely with our clients throughout the change integration process. This collaboration allows for transparent communication, ensuring that every update is aligned with the client’s vision and the project’s evolving needs.</p>"
        },
        {
          "title": "Adaptable to Complex Project Requirements",
          "content": "<p>Our team specializes in customizing CAD services for diverse projects with unique challenges. By applying advanced solutions and innovative techniques, we ensure our CAD drawings exceed intricate project demands. Our adaptable approach effectively tackles each project’s specific intricacies, significantly boosting its success and efficiency. Get Support Today</p>"
        }
      ]
    },
    "commitment": {
      "title": "We Are Your Partner in Crafting and Maintaining Exceptional Electrical Drawings",
      "content": "<p>At Twilight Automation, our CAD services culminate in a seamless design experience, ensuring excellence from the inception of your drawings to their ongoing maintenance and updating. Our holistic approach to design sets us apart, providing you with a service that is as efficient as it is precise.</p>",
      "button": "Contact Support",
      "imageAlt": "Electrical Panel",
      "boxes": [
        {
          "icon": "route",
          "title": "Comprehensive Design Lifecycle Management",
          "content": "<p>We understand that CAD services are not just about creating drawings; they’re about managing the entire design lifecycle. Our team is equipped to support you through every phase, from initial creation to continuous updates, ensuring that your drawings always reflect the current state of your project and adhere to the highest standards.</p>",
          "button": "Contact Us Today"
        },
        {
          "icon": "checkbox-checked",
          "title": "Ensuring Design Relevance and Compliance",
          "content": "<p>Our commitment to maintaining the relevance and compliance of your electrical drawings is unwavering. We continually update designs to reflect the latest industry standards and technological advancements, ensuring that your projects are not just compliant but also at the forefront of industry practices.</p>",
          "button": "Contact Us Today"
        },
        {
          "icon": "handshake",
          "title": "Streamlined Collaboration and Communication",
          "content": "<p>Our process is designed for streamlined collaboration and communication with our clients. We ensure that you are involved and informed at every step, providing regular updates and seeking your input to guarantee that the final product truly aligns with your vision and requirements.</p>",
          "button": "Contact Us Today"
        },
        {
          "icon": "rocket",
          "title": "Exceeding Expectations with Every Design",
          "content": "<p>Choosing Twilight Automation for your CAD needs means choosing a partner committed to exceeding your expectations. Our dedication to quality, precision, and client satisfaction ensures that every design we deliver is not just a drawing but a blueprint for success.</p>",
          "button": "Contact Us Today"
        }
      ]
    },
    "cta": {
      "title": "CAD Electrical Drawings Done Right",
      "content": "<p>Don’t hesitate to contact us today. Whether you have a question, need a consultation, or are ready to start a project, our team is here to assist you. Experience the Twilight Automation difference and take the first step towards a future where your business is empowered by the best in CAD services.</p>",
      "button": "Contact Us Today"
    },
    "path": "/services/cad-services/",
    "underServices": true
  },
  {
    "slug": "troubleshooting-support",
    "title": "Troubleshooting / Support",
    "subtitle": "Your Trusted Partner in Electrical System Troubleshooting",
    "intro": {
      "title": "Your Trusted Partner in Electrical System Troubleshooting",
      "content": "<p>At Twilight Automation, we understand the complex nature of electrical systems. Our seasoned experts are adept at diagnosing and resolving any issues you may encounter with your electrical systems. We bring a wealth of experience to the table, equipped with the skills to swiftly troubleshoot and repair intricate electrical systems.</p>",
      "tagline": "Comprehensive Diagnostics and Resolutions for Electrical System Challenges"
    },
    "splits": [
      {
        "title": "Faulty Components Identification and Replacement",
        "content": "<p>Whether it’s identifying faulty components or addressing programming issues, we possess the knowledge and insight to replace parts with precision. We ensure that every component of your electrical system is functioning as it should, leading to optimal performance.</p>"
      },
      {
        "title": "Minimizing Downtime and Maximizing Productivity",
        "content": "<p>We tackle issues head-on. Our focus on efficiency and effectiveness means we strive to minimize downtime and maximize productivity. With Twilight Automation, you can count on swift resolutions that keep your operations running smoothly.</p>"
      }
    ],
    "panels": {
      "title": "Swift and Accurate Programming Solutions",
      "content": "<p>Our ability to seamlessly edit and augment existing programs sets us apart. We ensure that your systems remain adaptable to evolving demands, making us the perfect partner for businesses that value efficiency and effectiveness.</p>",
      "accordion": [
        {
          "title": "Common Issues and Quick Fixes",
          "content": "<p>Are you experiencing a snag? Check out our list of common issues and their quick fixes. From connectivity problems to resetting your device, follow these steps to get back on track swiftly.</p>"
        },
        {
          "title": "Device Compatibility Concerns",
          "content": "<p>Not sure if your device is compatible? We've got you covered. Learn more about device requirements, system updates, and how to ensure a seamless integration with our service.</p>"
        },
        {
          "title": "Improving Performance",
          "content": "<p>Is your system running slower than expected? Explore our tips on optimizing performance, from clearing cache to managing resources, ensuring you get the best experience possible.</p>"
        },
        {
          "title": "Contacting Support",
          "content": "<p>When in doubt, reach out! Our dedicated support team is ready to assist you with any technical queries or issues. Find out how to contact us and the support options available.</p>"
        }
      ],
      "button": "Contact Us Today",
      "imageAlt": "Industrial Automation electrical panel."
    },
    "advances": {
      "title": "Expert Electrical Troubleshooting Services",
      "content": "<p>At Twilight Automation, we specialize in unraveling the complexities of electrical systems. Our team of seasoned experts is here to diagnose and address any issues you may face, leveraging extensive experience and skill to ensure a swift resolution.</p>",
      "checks": [
        "Professional Diagnostics",
        "Swift Repairs",
        "Expert Technicians",
        "Comprehensive Support"
      ],
      "imageAlt": "Worker installing a controller in an electrical panel."
    },
    "modernize": {
      "title": "Comprehensive and Prompt Solutions",
      "content": "",
      "accordion": [
        {
          "title": "Understanding Your System",
          "content": "<p>We pride ourselves on getting to the heart of your electrical challenges. Our capability to swiftly understand and diagnose your systems ensures minimal downtime and enhanced performance.</p>"
        },
        {
          "title": "Swift and Efficient Repairs",
          "content": "<p>Our priority is to resolve any issues with extreme efficiency. We bring precision to every job, ensuring you benefit from rapid and effective repairs.</p>"
        },
        {
          "title": "Experience You Can Trust",
          "content": "<p>With years of experience in handling complex electrical systems, you can trust Twilight Automation to deliver reliable solutions every time. Your electrical system's integrity and functionality are our top concerns.</p>"
        }
      ],
      "button": "Get Help Now",
      "imageAlt": "Electrical Box"
    },
    "expertise": {
      "title": "Troubleshooting & Support Services",
      "content": "<p>At Twilight Automation, we are dedicated to offering comprehensive support to ensure your systems run smoothly and efficiently. Our team of experts is available to assist with any issues you may encounter, providing prompt and effective solutions tailored to your needs.</p>",
      "button": "Get Support Today",
      "logoAlt": "Twilight Automation Secondary Logo",
      "imageAlt": "closeup of electrical panel controllers",
      "accordion": [
        {
          "title": "Common Issues Resolved",
          "content": "<p>We tackle a variety of common issues, including software glitches, connectivity problems, and hardware malfunctions. Our team works diligently to understand and resolve your challenges promptly, minimizing downtime and ensuring your operations are back on track.</p>"
        },
        {
          "title": "How to Reach Our Support Team",
          "content": "<p>You can contact our support team through various channels such as phone, email, or live chat. Our friendly and knowledgeable staff are ready to assist you with any questions or issues, ensuring you receive the support you need when you need it.</p>"
        },
        {
          "title": "Additional Resources Available",
          "content": "<p>Explore our library of resources including detailed guides, troubleshooting tips, and FAQs designed to help you solve issues independently. Additionally, our online forum allows you to connect with other users and share insights and solutions.</p>"
        },
        {
          "title": "Schedule a Service Appointment",
          "content": "<p>For more complex issues requiring on-site support, schedule a service appointment with our experienced technicians. We prioritize your needs and work around your schedule to provide timely assistance that helps maintain your system's performance. Get Support Today</p>"
        }
      ]
    },
    "commitment": {
      "title": "Comprehensive Support for Seamless Operations",
      "content": "<p>At Twilight Automation, we are committed to ensuring your systems function optimally. Our expert team is ready to assist with any technical challenges, offering customized solutions that address your specific needs efficiently and effectively.</p>",
      "button": "Contact Support",
      "imageAlt": "Electrical Panel",
      "boxes": [
        {
          "icon": "shield-check",
          "title": "24/7 Assistance",
          "content": "<p>Our dedicated support team is available around the clock to provide immediate solutions. No matter the issue, we are here to ensure a swift resolution and minimal disruption to your operations.</p>",
          "button": "Get Help"
        },
        {
          "icon": "chart-line",
          "title": "Expert Troubleshooting",
          "content": "<p>With years of experience, our experts can diagnose and rectify issues quickly. We tailor our approach to meet your specific requirements, ensuring that your systems are back up and running with minimal downtime.</p>",
          "button": "Learn More"
        }
      ]
    },
    "cta": {
      "title": "Here For You 24/7",
      "content": "<p>Discover the unmatched expertise of Twilight Automation today. Reach out to us to explore our cutting-edge electrical engineering solutions and uncover how we can revolutionize your business operations. Let us illuminate the path to your success!</p>",
      "button": "Contact Us Today"
    },
    "path": "/services/troubleshooting-support/",
    "underServices": true
  },
  {
    "slug": "plc-and-hmi-data-collection-services",
    "title": "PLC and HMI Data Collection Services",
    "subtitle": "Turn Your Equipment Data into Actionable Insights",
    "intro": {
      "title": "PLC & HMI Data Collection Expertise",
      "content": "<p>Twilight Automation helps you unlock the value hidden in your equipment. Our PLC and HMI data collection services give you clear visibility into key performance metrics across your operation—so you can make better decisions, reduce waste, and drive real cost savings.</p>"
    },
    "splits": [
      {
        "title": "Monitoring What Matters Most to Your Operation",
        "content": "<p>We design and implement custom data collection solutions that track the metrics most relevant to your process—water usage, gas consumption, cycle counts, throughput, downtime events, and more. Whether your goal is efficiency, waste reduction, or simply better control over your operation, we build systems that make your data easy to access and act on.</p>"
      },
      {
        "title": "Custom Solutions Designed Around Your Process",
        "content": "<p>No two operations are alike, which is why we don't offer cookie-cutter data systems. We work directly with your existing PLCs and HMIs to develop tailored collection strategies that integrate seamlessly with your current infrastructure—giving you meaningful insight without requiring a complete system overhaul.</p>"
      }
    ],
    "panels": {
      "title": "Data Collection Solutions Built Around Your Needs",
      "content": "<p>At Twilight Automation, our approach to PLC and HMI data collection centers on delivering solutions that align precisely with your operational goals. We focus on the data that drives decisions—not just the data that's easy to collect.</p>",
      "accordion": [
        {
          "title": "Assessment and System Discovery",
          "content": "<p>Every engagement begins with a thorough review of your existing PLC and HMI infrastructure. We identify what data is already being captured, what gaps exist, and what additional inputs are needed to give you complete visibility. This discovery phase ensures that the solution we design is grounded in the realities of your system—not a generic template.</p>"
        },
        {
          "title": "Solution Design and Implementation",
          "content": "<p>Once we understand your operation, our engineers design a data collection architecture tailored to your equipment and goals. We configure your PLCs and HMIs to capture the right data points, establish reliable communication pathways, and implement the logging and display logic needed to present that information in a way your team can actually use.</p>"
        },
        {
          "title": "User-Friendly Dashboards and Displays",
          "content": "<p>Raw data is only valuable when it's easy to interpret. We build clear, intuitive HMI screens and dashboards that surface the metrics your operators and managers need at a glance. From real-time production counts to historical trend views, we design the interface around how your team actually works—keeping complexity behind the scenes where it belongs.</p>"
        },
        {
          "title": "Accuracy, Reliability, and Ongoing Support",
          "content": "<p>A data collection system is only as useful as the data it produces. We rigorously validate every solution we implement to ensure accuracy and reliability from day one. And because systems evolve, we're available for ongoing support—whether that means adding new data points, adjusting displays, or troubleshooting as your operation changes.</p>"
        }
      ],
      "button": "Contact Us Today",
      "imageAlt": "Industrial Automation electrical panel."
    },
    "advances": {
      "title": "Better Data. Smarter Decisions. Real Savings.",
      "content": "<p>Operations that invest in structured data collection consistently gain a competitive edge. When you can see exactly what's happening across your process in real time, you're in a position to act faster, spend smarter, and run leaner.</p>",
      "checks": [
        "Reduces waste by identifying inefficiencies in resource usage",
        "Improves decision-making with accurate, real-time performance data",
        "Increases production visibility across shifts, lines, and facilities"
      ],
      "imageAlt": "Worker installing a controller in an electrical panel."
    },
    "modernize": {
      "title": "Data That Drives Real Operational Improvements",
      "content": "",
      "accordion": [
        {
          "title": "Utility and Resource Consumption Tracking",
          "content": "<p>Understanding how much water, gas, electricity, or compressed air your equipment consumes—and when—gives you the foundation to reduce waste and control operating costs. We configure your PLCs to log consumption data at the granularity you need, from shift-level summaries to per-cycle breakdowns, so you always know where resources are going.</p>"
        },
        {
          "title": "Production and Cycle Count Monitoring",
          "content": "<p>Accurate cycle counts and production totals are critical for scheduling, quality control, and throughput analysis. We implement reliable count tracking directly within your PLC logic, with HMI displays that give operators real-time visibility and management the historical data needed to identify trends and plan capacity.</p>"
        },
        {
          "title": "Downtime and Event Logging",
          "content": "<p>Knowing that a line went down is one thing—knowing why, for how long, and how often is what drives meaningful improvement. We set up event logging and alarm history tracking that captures downtime causes and durations, giving your team the insight needed to address root causes and reduce recurring disruptions.</p>"
        }
      ],
      "button": "Get Help Now",
      "imageAlt": "Electrical Box"
    },
    "expertise": {
      "title": "Deep PLC and HMI Knowledge Behind Every Solution",
      "content": "<p>Effective data collection requires more than just connecting a few signals. It demands a thorough understanding of PLC architecture, communication protocols, HMI development, and the operational context in which the system will be used. Our team brings all of that to every project.</p>",
      "button": "Get Support Today",
      "logoAlt": "Twilight Automation Secondary Logo",
      "imageAlt": "closeup of electrical panel controllers",
      "accordion": [
        {
          "title": "Structured Data Collection Within the PLC",
          "content": "<p>We build data collection directly into your PLC logic—not as an afterthought, but as a deliberate part of the program structure. This means properly handling data types, managing scan cycle timing, and ensuring that values are captured accurately without impacting machine performance or control reliability.</p>"
        },
        {
          "title": "Getting Data Where It Needs to Go",
          "content": "<p>Collected data is only valuable if it reaches the right place. We configure communication between your PLCs, HMIs, and any upstream systems—whether that's a local display, a network historian, a SCADA system, or a simple data log. We handle the protocol configuration, network setup, and data mapping so information flows cleanly and consistently.</p>"
        },
        {
          "title": "HMI Development That Operators Actually Use",
          "content": "<p>A well-built HMI screen is the difference between data that gets acted on and data that gets ignored. We design displays around how your operators work—clear layouts, logical navigation, and meaningful visualizations that surface the right information at the right time without clutter or confusion.</p>"
        },
        {
          "title": "Schedule a Service Appointment",
          "content": "<p>Schedule a service appointment with our experienced technicians. We prioritize your needs and work around your schedule to provide timely assistance that helps maintain your system's performance. Request A Service Today</p>"
        }
      ]
    },
    "commitment": {
      "title": "Our Commitment to Quality and Client Success",
      "content": "<p>Every data collection solution we deliver is built to work accurately from day one and keep working as your operation evolves. We don't consider a project complete until the data is clean, the displays make sense, and your team feels confident using what we've built.</p>",
      "button": "Contact Support",
      "imageAlt": "Electrical Panel",
      "boxes": [
        {
          "icon": "shield-check",
          "title": "Quality Assurance. Accurate Data You Can Trust.",
          "content": "<p>Bad data leads to wrong decisions and erodes confidence in the system. Before any solution goes live, we verify that every data point being collected is accurate. We test under actual production conditions, not just bench conditions, so you know the system will perform when it counts. And if something doesn't look right, we find out why before you ever see it.</p>",
          "button": "Get Help"
        },
        {
          "icon": "chart-line",
          "title": "From Your Process to Your Screen. Built Around Your Operation.",
          "content": "<p>We start every project by learning your process—what you make, how you make it, and what information would help you run it better. From there, we work backwards to determine the relevant data and how it should be presented so your team can act on it quickly. The result is a system that feels like it was built for your facility, because it was.</p>",
          "button": "Learn More"
        }
      ]
    },
    "cta": {
      "title": "Contact Us Today",
      "content": "<p>Ready to start getting more out of your equipment data? Get in touch with Twilight Automation to discuss your operation and discover what a custom PLC and HMI data collection solution can do for you.</p>",
      "button": "Contact Us Today"
    },
    "path": "/plc-and-hmi-data-collection-services/",
    "underServices": false
  },
  {
    "slug": "preventative-maintenance-services",
    "title": "Preventative Maintenance Services",
    "subtitle": "Reduce Downtime. Improve Reliability. Maximize Equipment Performance.",
    "intro": {
      "title": "Reliable Preventative Maintenance",
      "content": "<p>Twilight Automation understands that unplanned downtime is one of the most costly disruptions a facility can face. Our preventive maintenance (PM) services are engineered to keep your equipment running reliably and efficiently—reducing the risk of unexpected failures before they impact your production.</p>",
      "tagline": "Keeping your running smoothly is our priority."
    },
    "splits": [
      {
        "title": "Keeping Your Equipment Running at Peak Performance",
        "content": "<p>We work directly with your existing systems to perform routine maintenance, identify potential issues early, and eliminate the costly surprises that come with reactive repair. Our team brings deep technical knowledge and a systematic approach to every PM engagement, ensuring that each visit leaves your equipment in better condition than we found it.</p>"
      },
      {
        "title": "Custom PM Programs Tailored to Your Operation",
        "content": "<p>If your equipment doesn't currently have a PM program in place, we can develop customized maintenance procedures built specifically around your operation. Whether you need monthly, semi-annual, or annual support, we offer flexible programs designed to match your production schedule and keep your facility performing at its best.</p>"
      }
    ],
    "panels": {
      "title": "Preventive Maintenance Programs Built Around Your Needs",
      "content": "<p>At Twilight Automation, our approach to preventive maintenance centers on delivering programs that align precisely with your specific operational requirements. No two facilities are alike, which is why we never take a one-size-fits-all approach.</p>",
      "accordion": [
        {
          "title": "Assessment and Planning",
          "content": "<p>Every PM engagement begins with a thorough assessment of your existing equipment and systems. We evaluate current condition, identify wear patterns, and review any historical failure data. This groundwork allows us to develop a maintenance schedule and checklist tailored to your specific machines, environment, and production demands—ensuring we focus effort where it matters most.</p>"
        },
        {
          "title": "Routine Maintenance Execution",
          "content": "<p>Our skilled technicians carry out each maintenance visit with precision and care. Tasks are completed according to your customized PM plan—covering lubrication, calibration, electrical inspection, cleaning, component checks, and any other procedures specific to your equipment. We document every visit with detailed service records so you always have a clear maintenance history.</p>"
        },
        {
          "title": "Early Issue Detection",
          "content": "<p>One of the most valuable benefits of a PM program is catching problems before they escalate. Our technicians are trained to identify signs of wear, misalignment, electrical degradation, and other warning indicators during every visit. When a potential issue is found, we communicate it promptly and work with you to address it on your timeline—not in the middle of a production run.</p>"
        },
        {
          "title": "Safety and Compliance",
          "content": "<p>Safety is built into every maintenance procedure we perform. We adhere to NFPA 70E electrical safety standards and follow applicable OSHA guidelines throughout our work. Our documentation practices also support your facility's compliance requirements, giving you confidence that your maintenance records are accurate and audit-ready.</p>"
        }
      ],
      "button": "Contact Us Today",
      "imageAlt": "Industrial Automation electrical panel."
    },
    "advances": {
      "title": "Reduce Downtime. Lower Costs. Improve Reliability.",
      "content": "<p>A well-executed preventive maintenance program delivers measurable results across your operation. Facilities that invest in PM consistently see fewer emergency repairs, longer equipment lifespans, and more predictable operating costs.</p>",
      "checks": [
        "Reduces unplanned downtime and emergency repair costs",
        "Extends equipment lifespan and protects your capital investment",
        "Improves safety by catching electrical and mechanical hazards early"
      ],
      "imageAlt": "Worker installing a controller in an electrical panel."
    },
    "modernize": {
      "title": "Flexible Maintenance Programs for Every Operation",
      "content": "",
      "accordion": [
        {
          "title": "Monthly Maintenance Programs",
          "content": "<p>For high-utilization equipment or critical systems that run continuously, a monthly PM schedule provides the most frequent touchpoints to catch issues early and keep performance consistent. Monthly programs are ideal for facilities where even a brief outage carries significant production impact.</p>"
        },
        {
          "title": "Semi-Annual Maintenance Programs",
          "content": "<p>An annual PM program is a practical starting point for equipment that sees lighter duty or for operations building their first formal maintenance structure. Annual visits allow for a complete inspection, servicing, and documentation of all equipment covered under the program, giving you a reliable baseline and peace of mind heading into each new production year.</p>"
        },
        {
          "title": "Experience You Can Trust",
          "content": "<p>With years of experience we can identify problembs before they happen. Our preventive maintenance service is designed to be proactive and not reactionary, reducing production downtime and increasing your revenue.</p>"
        }
      ],
      "button": "Get Help Now",
      "imageAlt": "Electrical Box"
    },
    "expertise": {
      "title": "Deep Industry Knowledge Supporting Every Maintenance Visit",
      "content": "<p>The quality of a preventive maintenance program is only as good as the people delivering it. At Twilight Automation, our team brings hands-on experience across a wide range of industrial equipment, control systems, and automation platforms.</p>",
      "button": "Get Support Today",
      "logoAlt": "Twilight Automation Secondary Logo",
      "imageAlt": "closeup of electrical panel controllers",
      "accordion": [
        {
          "title": "Experienced Technicians",
          "content": "<p>Our technicians are seasoned professionals with field experience across diverse industrial environments. They bring practical, real-world knowledge to every maintenance visit—not just textbook procedures—enabling them to identify issues that checklists alone might miss.</p>"
        },
        {
          "title": "Continuous Technical Training",
          "content": "<p>Technology and equipment evolve, and so does our team. We invest in ongoing training to keep our technicians current on the latest equipment platforms, diagnostic tools, and safety standards. This ensures we're always equipped to service what you have on your floor.</p>"
        },
        {
          "title": "Collaborative Approach",
          "content": "<p>We work alongside your internal maintenance staff, not around them. Our technicians communicate clearly, share what we find, and coordinate scheduling to minimize disruption. You're never left wondering what was done or why—we keep you informed every step of the way.</p>"
        },
        {
          "title": "Schedule a Service Appointment",
          "content": "<p>Schedule a service appointment with our experienced technicians. We prioritize your needs and work around your schedule to provide timely assistance that helps maintain your system's performance. Request A Service Today</p>"
        }
      ]
    },
    "commitment": {
      "title": "Our Commitment to Reliability and Client Success",
      "content": "<p>At Twilight Automation, we see ourselves as long-term partners in keeping your operation running—not just vendors who show up once a year. Every PM program we manage is backed by our commitment to quality, communication, and continuous improvement.</p>",
      "button": "Contact Support",
      "imageAlt": "Electrical Panel",
      "boxes": [
        {
          "icon": "shield-check",
          "title": "Quality Assurance – A Promise Delivered",
          "content": "<p>Every maintenance task we perform is completed to a high standard, documented thoroughly, and reviewed for accuracy. Our service reports give you a clear record of work completed, findings noted, and any recommended follow-up actions—so nothing falls through the cracks.</p>",
          "button": "Get Help"
        },
        {
          "icon": "chart-line",
          "title": "Client-Centric Approach – Your Uptime, Our Priority",
          "content": "<p>We build our PM programs around your production schedule and operational priorities, not ours. We listen carefully, plan proactively, and communicate openly. Our goal is to be the maintenance partner that makes your facility manager's job easier and your equipment more dependable.</p>",
          "button": "Learn More"
        }
      ]
    },
    "cta": {
      "title": "Contact Us Today",
      "content": "<p>Ready to build a preventive maintenance program that fits your facility? Get in touch with Twilight Automation to discuss your equipment, your schedule, and how we can help you avoid costly downtime.</p>",
      "button": "Contact Us Today"
    },
    "path": "/preventative-maintenance-services/",
    "underServices": false
  }
];

export const servicePages = Object.fromEntries(pages.map((p) => [p.slug, p])) as Record<string, ServicePageData>;
