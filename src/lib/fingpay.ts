export const ASSET = "/wp-content/uploads";

export const heroBullets = [
  "Robust Payment Stack",
  "Native SDKs for Android & iOS",
  "API Integrations with your App",
];

export const heroStats = [
  { label: "CMS", prefix: "₹", value: "40", suffix: "K Cr.+" },
  { label: "Digital Payment / PA", prefix: "₹", value: "45", suffix: "K Cr.+" },
  { label: "BC Business", prefix: "₹", value: "35", suffix: "K Cr.+" },
  { label: "Merchant Networks", prefix: "", value: "2.5", suffix: " Million" },
];

export const clientLogos = [
  `${ASSET}/2026/02/1.png`,
  `${ASSET}/2025/12/2.png`,
  `${ASSET}/2026/02/4.png`,
  `${ASSET}/2026/02/5.png`,
  `${ASSET}/2026/02/6.png`,
  `${ASSET}/2026/02/7.png`,
  `${ASSET}/2026/02/8.png`,
  `${ASSET}/2026/02/9.png`,
  `${ASSET}/2025/12/Frame-1707479292.png`,
  `${ASSET}/2025/12/IIFL.NS_BIG.D-3.png`,
  `${ASSET}/2025/12/image-169.png`,
  `${ASSET}/2025/12/image-170.png`,
  `${ASSET}/2025/12/image-171.png`,
  `${ASSET}/2025/12/image-172.png`,
  `${ASSET}/2025/12/image-173.png`,
  `${ASSET}/2025/12/image.png`,
  `${ASSET}/2025/12/LOGO-MAIN-2.png`,
  `${ASSET}/2025/12/marg_no_bg.png`,
  `${ASSET}/2025/12/medica_no_bg.png`,
  `${ASSET}/2026/01/Muthoot_Finance_Logo.svg.png`,
  `${ASSET}/2025/12/swil_no_bg.png`,
];

export type ProductMedia = { kind: "youtube"; id: string } | { kind: "image"; src: string };

export type Product = {
  label: string;
  intro: string;
  headline: string;
  points: string[];
  media: ProductMedia;
};

export type Industry = {
  id: string;
  label: string;
  icon: "bank" | "users" | "building" | "layers";
  logos: string[];
  products: Product[];
};

const bfsiLogos = [
  `${ASSET}/2025/12/123pay.png`,
  `${ASSET}/2025/12/UPIauto.png`,
  `${ASSET}/2025/12/UPI.png`,
  `${ASSET}/2025/12/1.png`,
  `${ASSET}/2026/02/Group-1000011034-1.png`,
];

const bcLogos = [
  `${ASSET}/2025/12/123pay.png`,
  `${ASSET}/2025/12/UPIauto.png`,
  `${ASSET}/2025/12/UPI.png`,
  `${ASSET}/2025/12/1.png`,
  `${ASSET}/2026/02/Group-1000011034-2.png`,
];

const b2bLogos = [
  `${ASSET}/2025/12/New_Project__3_-removebg-preview.png`,
  `${ASSET}/2025/12/123pay.png`,
  `${ASSET}/2025/12/UPIauto.png`,
  `${ASSET}/2025/12/UPI.png`,
  `${ASSET}/2026/02/Group-1000011034-1.png`,
];

export const industries: Industry[] = [
  {
    id: "bfsi",
    label: "BFSI",
    icon: "bank",
    logos: bfsiLogos,
    products: [
      {
        label: "KYC & Onboarding Solution",
        intro:
          "Digitize customer onboarding with instant KYC, bank verification, and compliance checks via Fingpay’s API/SDK, whitelabel customer apps or WhatsApp solutions",
        headline: "Instant onboarding. Verified customers. Zero friction.",
        points: [
          "Paperless KYC (Aadhaar, PAN, Video, Bank verification)",
          "Real-time validation with full audit trail",
          "Fully API/SDK driven, WhatsApp journey",
          "Ready-to-disburse accounts in minutes",
          "Compliant, secure, and traceable",
        ],
        media: { kind: "youtube", id: "NN3Ez9gbqpM" },
      },
      {
        label: "Agent Collection App, SDK & APIs",
        intro:
          "Enable fast, reliable digital collections with a plug-and-play field app, RESTful APIs, and embeddable SDKs.",
        headline: "Start collecting in minutes. Reconcile instantly.",
        points: [
          "Plug-and-play app for digital field collections",
          "Generate Dynamic QRs (Centre/Group or Individual)",
          "Native SDKs and APIs for custom app integration",
          "Offline support with auto-sync",
          "Real-time reconciliation and audit logs",
        ],
        media: { kind: "youtube", id: "bu6SYWn7ZV8" },
      },
      {
        label: "Static QR on Loan Card/Passbook",
        intro: "Assign a single reusable UPI QR per customer for payments.",
        headline: "One QR. All payments. No confusion.",
        points: [
          "Works with any UPI app",
          "Auto-mapped to loan and customer ID",
          "Instant confirmation and reconciliation",
          "Eliminates cash and branch visits",
          "No suspense payments",
        ],
        media: { kind: "youtube", id: "bjNLFwkQX9U" },
      },
      {
        label: "Smart Cash Management Services (CMS)",
        intro:
          "Secure field cash collections with end-to-end tracking, authorized Cash drop points, and instant reconciliation.",
        headline: "Secure cash collections. Zero leakage.",
        points: [
          "18,000+ pincodes, 8L+ Merchants for instant cash deposit",
          "Same day settlements",
          "Instant digital acknowledgement for cash collection",
          "Tokenized/Bulk deposits at authorized CMS points",
          "GPS, Geo-fencing, and audit trail for every cash drop",
          "Reduced cash risk, faster reconciliation, lower exposure",
        ],
        media: { kind: "youtube", id: "cMkLp8_QBhk" },
      },
      {
        label: "White Label Customer App",
        intro:
          "Empower customers to self-pay EMIs and other value added services via a customized mobile app.",
        headline: "Self-service repayments. Zero follow-up.",
        points: [
          "In-app EMI payments (UPI & PG)",
          "Instant status and updated Loan Statement",
          "Auto reminders and notifications",
          "Self-Service (FAQ and AI Chatbot)",
          "Cross-Sell benefits",
        ],
        media: { kind: "youtube", id: "iLXiSY-JPyo" },
      },
      {
        label: "AI VoiceBot for Follow up and collections",
        intro:
          "Automate high-volume customer calls using an intelligent AI voice agent for follow-ups and collections.",
        headline: "Always available. Always consistent.",
        points: [
          "Outbound payment reminder and follow-up calls",
          "Multilingual, natural-sounding conversations",
          "Promise-to-Pay and callback capture",
          "Sensitive case detection and human escalation",
          "Automated SMS / WhatsApp follow-ups with payment links",
        ],
        media: { kind: "youtube", id: "G-ETJexXb7E" },
      },
    ],
  },
  {
    id: "sme",
    label: "SME/MSME",
    icon: "users",
    logos: bfsiLogos,
    products: [
      {
        label: "Multiple Payment options on every invoice with auto recon in the ERP",
        intro:
          "Enable instant B2B/B2C payment collection like UPI, Virtual Accounts (NEFT/RTGS/IMPS) & others on the invoices with auto reconciliation in the ERP/Billing software.",
        headline: "Payment Collections and Reconciliation Solved",
        points: [
          "Real-time payments visibility",
          "Automatic invoice and customer mapping",
          "Faster & automated outstanding dues closure",
          "Integration to your ERP for Reconciliation",
        ],
        media: { kind: "youtube", id: "xTwWBNxNxRA" },
      },
      {
        label: "Field Collection Apps for Employees",
        intro: "Enable sales/delivery teams to instantly collect payments at delivery.",
        headline: "Digital delivery collections. Full field visibility.",
        points: [
          "Point-of-delivery collections",
          "Sales/Delivery tracking with location tags",
          "Instant receipts & status updates",
          "All payment modes supported",
        ],
        media: {
          kind: "image",
          src: `${ASSET}/2025/12/WhatsApp-Image-2026-01-10-at-9.44.11-PM.jpeg`,
        },
      },
      {
        label: "Reconciliation & Ledger Platform",
        intro:
          "Get a real-time view of daily collections, field activity, and customer ledgers on one platform.",
        headline: "Payment Collections and Reconciliation Solved",
        points: [
          "Daily auto-reconciliation",
          "Customer/Partner ledgers & ageing",
          "Invoice-to-payment matching",
          "Faster day-end closing",
          "Audit-ready",
        ],
        media: { kind: "youtube", id: "7WKTxQ7ujbs" },
      },
      {
        label: "AI Voice Bot for Order Capture & Invoice Follow-ups",
        intro:
          "Automate order-taking and invoice follow-ups with an intelligent AI voice agent",
        headline: "From enquiry to closure. Without manual calls.",
        points: [
          "Automated order capture with structured data logging",
          "Real-time routing of requests to sales or operations teams",
          "Automated invoice reminders and status confirmation",
          "Promise-to-pay tracking and final closure management",
          "Multi-channel & Multi-lingual follow-ups via SMS & WhatsApp",
        ],
        media: { kind: "youtube", id: "PddwZypdtGU" },
      },
    ],
  },
  {
    id: "bc",
    label: "Corporate BC",
    icon: "building",
    logos: bcLogos,
    products: [
      {
        label: "Aadhaar Touch Point Operator API’s/SDK for your network",
        intro: "Enable last-mile cash in and cash out through Aadhaar-based banking.",
        headline: "Turn Every Outlet into a Banking Point",
        points: [
          "Plug-and-play AEPS SDKs and APIs",
          "Real-time authentication, settlement, and reconciliation",
          "NPCI-compliant, high-uptime infrastructure",
          "Higher commissions and faster rollout",
        ],
        media: { kind: "youtube", id: "pcFflWQ-pTU" },
      },
      {
        label: "Turn your outlet into Merchants",
        intro: "Accept digital payments using UPI, BHIM Aadhaar Pay, MPOS, Soundbox.",
        headline: "Cardless. Cashless. Frictionless Payments.",
        points: [
          "All payment options enabled",
          "BAP Payments via fingerprint, iris, or face authentication",
          "Instant bank credit and faster checkout",
          "Designed for low-connectivity environments",
        ],
        media: { kind: "youtube", id: "pILh3UwuhWI" },
      },
      {
        label: "Enabling BC Agents for mATM Services",
        intro: "Provide ATM-like cash access at BC locations.",
        headline: "Making ATMs Accessible in Every Village",
        points: [
          "Real-time switching, settlement, and reporting",
          "High-uptime, low-decline architecture",
          "Built for last-mile banking at scale",
          "PCI-compliant, fast and secure processing",
        ],
        media: { kind: "youtube", id: "NnIy8H0TD54" },
      },
    ],
  },
  {
    id: "b2b",
    label: "B2B Enterprise",
    icon: "layers",
    logos: b2bLogos,
    products: [
      {
        label: "Unified Payments & Customer Collections",
        intro:
          "Fingpay’s platform enables large businesses to collect customer payments across various payment modes",
        headline: "Collect from Anywhere. Track in One Place.",
        points: [
          "One integration for all payment modes",
          "Real-time payment status and settlement visibility",
          "Automatic mapping to orders, customers, and invoices",
          "High-volume, peak-load ready infrastructure",
          "Audit-ready reports",
        ],
        media: { kind: "youtube", id: "QiVvRKKGyAU" },
      },
      {
        label: "Virtual Accounts & Auto Reconciliation",
        intro:
          "Assign unique virtual accounts to customers, partners, or locations for auto-identified and real-time reconciled payments.",
        headline: "Know Who Paid. The Moment They Pay.",
        points: [
          "Unique accounts per customer, branch, or channel",
          "Auto-posting into ERP / Tally / SAP",
          "No unidentified credits or manual matching",
          "Instant daily reconciliation and settlement reports",
          "Single view across multiple business units",
        ],
        media: { kind: "youtube", id: "Tra-hzBm3Hk" },
      },
      {
        label: "AI Voice Bot for Orders, Delivery & Payments",
        intro:
          "Fingpay’s AI voice platform automates order booking, delivery confirmation, and payment reminders via natural language calls, reducing effort and Opex.",
        headline: "Automate Conversations. Accelerate Closures.",
        points: [
          "Order booking and delivery confirmation calls",
          "Payment reminders and collection nudges",
          "Multi-language, automated calling, SMS, WhatsApp",
          "Real-time call outcomes and CRM updates",
          "Higher reach, lower operational cost",
        ],
        media: { kind: "youtube", id: "piTNIPShJUo" },
      },
    ],
  },
];

export type ApiItem = { name: string; text: string; icon: string };
export type ApiGroup = { id: string; label: string; icon: "card" | "building" | "user-check"; image: string; items: ApiItem[] };

export const apiGroups: ApiGroup[] = [
  {
    id: "pa",
    label: "Payment Aggregator",
    icon: "card",
    image: `${ASSET}/2025/11/chart-19.jpg`,
    items: [
      {
        name: "UPI & QR Payments",
        text: "Intent, static, dynamic Group/Individual QR and Payment Links with real-time status, callbacks, and instant settlement.",
        icon: "upi",
      },
      {
        name: "BHIM Aadhaar Pay",
        text: "Biometric-based merchant payments directly from Aadhaar-linked bank accounts.",
        icon: "fingerprint",
      },
      {
        name: "mPOS and mATM services",
        text: "Debit and credit card acceptance with PCI-compliant processing and centralised settlement.",
        icon: "card",
      },
      {
        name: "Payment Gateway",
        text: "UPI, Cards, Net Banking, Wallets, and Mandates through a single API/SDK.",
        icon: "wallet",
      },
      {
        name: "BBPS",
        text: "Utility and recurring bill collections under the NPCI BBPS ecosystem.",
        icon: "receipt",
      },
    ],
  },
  {
    id: "bc",
    label: "Business Correspondent",
    icon: "building",
    image: `${ASSET}/2025/12/chart-1-1.webp`,
    items: [
      {
        name: "Cash Management Services (CMS)",
        text: "Nationwide cash pickup and drop with real-time tracking and reconciliation through 8L Merchants in 18000+ Pincodes.",
        icon: "banknote",
      },
      {
        name: "AEPS Platform",
        text: "Aadhaar Enabled Payment System based cash withdrawal, deposit, and balance enquiry across rural and semi-urban India.",
        icon: "id",
      },
      {
        name: "Micro ATM Network",
        text: "Debit card based cash access at merchant outlets with live switching and settlement.",
        icon: "atm",
      },
      {
        name: "UPI QR Cash Withdrawal",
        text: "Cardless cash withdrawal via UPI QR for faster, frictionless access without biometrics.",
        icon: "qr",
      },
    ],
  },
  {
    id: "onb",
    label: "Onboarding & Verification",
    icon: "user-check",
    image: `${ASSET}/2025/11/image-43.jpg`,
    items: [
      {
        name: "Customer Onboarding Suite",
        text: "End-to-end digital onboarding workflows covering KYC, document capture, Credit Decisioning, and approval in a single integrated flow.",
        icon: "user-check",
      },
      {
        name: "Aadhaar Verification API",
        text: "OTP, biometric, and XML-based Aadhaar authentication for paperless, real-time onboarding.",
        icon: "id",
      },
    ],
  },
];

export type Testimonial = {
  name: string;
  role: string;
  quote: string;
  avatar?: string;
};

export const featuredTestimonial = {
  quote:
    "“Fingpay has revolutionized our approach to digital collections. Their innovative solutions and dedicated support have been instrumental in our growth.”",
  name: "Vivek Tiwari",
  role: "MD & CEO",
  org: "Satya Micro Capital",
  photo: `${ASSET}/2026/02/WhatsApp-Image-2026-02-01-at-5.22.38-PM.jpeg`,
  videoId: "xw2smEv6LiQ",
};

export const testimonials: Testimonial[] = [
  {
    name: "Amitesh Kumar",
    role: "COO / CFO, Midland MicroFin Ltd.",
    avatar: `${ASSET}/2026/02/WhatsApp-Image-2026-02-01-at-5.22.38-PM.jpeg`,
    quote:
      "“In order to become a world-class role model microfinance institution, Midland Microfin Limited always intended to be compliant-oriented, adopting proactive risk mitigation strategies, and always endeavors to bring innovation to the business model of the company. In line with the same philosophy, Midland Microfin Limited has collaborated with “Fingpay” for using their Cash Management Solutions for depositing repayment cash at the field level.\nThey have a robust network of CMS points at the rural level and a reconciliation system which helps us a lot. Fingpay has given us great satisfaction always through their support and services at the ground level. I hope to continue the cooperation many times over.”",
  },
  {
    name: "Aastha Gupta",
    role: "CEO, Share India Fincap Pvt. Ltd.",
    avatar: `${ASSET}/2025/11/image-4.png`,
    quote:
      "“As a satisfied customer, I can confidently say that Fingpay has revolutionized our approach to cashless collections. The platform’s reliability and ease of use have significantly boosted our operational efficiency, reducing the dependency on cash handling and ensuring a smooth flow of payments.\nFingpay’s innovative technology has empowered us to serve our customers better, especially in remote areas where digital payment accessibility was a challenge.\nIt has truly made a great impact on how we collect payments, paving the way for a more inclusive and cashless future. Kudos to the Fingpay team for their exceptional product and service!”",
  },
  {
    name: "Svatantra Microfin Private Limited",
    role: "Manager, Information Technology",
    quote:
      "“We have been working with Fingpay since 2018, and it has been an incredibly positive experience. Their EMI Collection services, Cash Management, and Digital Payments solutions have consistently met our business needs and exceeded our expectations. Over the years, we’ve seen continuous improvements and product enhancements, which have played a significant role in streamlining our operations and ensuring seamless financial transactions.”",
  },
  {
    name: "Sudhakar Seetha",
    role: "Head-Consumer Finance & MSME, Svasti MF",
    avatar: `${ASSET}/2026/05/SUDHAKAR-SEETHA-Professional-Picture-e1779951522960.png`,
    quote:
      "“At ‘Svasti Microfinance’, improving customer repayment convenience and strengthening digital collections are key priorities for us.\n‘Fingpay’ has been an important partner in this journey by enabling reliable and seamless payment solutions such as CMS, Intent SMS, and UPI eNACH. Their platform has helped us create a more structured and customer-friendly repayment experience, reducing dependency on manual collection efforts while increasing adoption of digital payment channels among our customers. We have seen meaningful improvements in repayment efficiency, process control, and collection visibility through their services. What stands out most is Fingpay’s responsiveness, operational reliability, and commitment to supporting our business requirements with speed and consistency. We value this partnership and look forward to working together to further strengthen our digital collections ecosystem and customer payment experience.”",
  },
  {
    name: "Krishna Gopal Gupta",
    role: "VP – Product & Process, SAVE Microfinance Pvt. Ltd.",
    avatar: `${ASSET}/2026/01/KRISHNA-GOPAL-GUPTA-Professional-Photo-e1779866718586.png`,
    quote:
      "“Integrating Fingpay’s UPI solutions has been instrumental for our business operations. We availed ourselves of their UPI based QR code solutions to offer our customers a faster, more reliable way to transact.\nThe platform delivers exceptional transaction success rates, and a highly secure payment environment. Fingpay’s technical support team made the deployment, and resolution to our day-to-day queries completely hassle-free, ensuring zero disruption to our daily business. We are incredibly satisfied with the efficiency and reliability of Fingpay’s UPI services. They are an outstanding partner for our business.”",
  },
];

export const mediaPosts = [
  {
    title: "Inspiring Leadership Exchange at AIMA YLC 2024",
    image: `${ASSET}/2025/11/image-9.jpg`,
  },
  {
    title: "Knowledge Exchange on the Future of Microlending",
    image: `${ASSET}/2025/11/image-10.jpg`,
  },
  {
    title: "Ground Engagement with Community Partners",
    image: `${ASSET}/2025/11/image-11-1.jpg`,
  },
  {
    title: "Welcoming Ms. Purvi Bhavsar at Our Indore Office",
    image: `${ASSET}/2025/12/chart.jpg`,
  },
  {
    title: "Fintech Meetup with Abhishant Pant at Fingpay",
    image: `${ASSET}/2025/12/chart-1.jpg`,
  },
  {
    title: "Reinventing Business Models: A Panel Discussion",
    image: `${ASSET}/2025/12/chart-2.jpg`,
  },
];

export const problems = [
  {
    title: "Rural Digital Payments",
    image: `${ASSET}/2026/02/New-Project-7.png`,
    problem: "Millions excluded from the digital economy — no smartphones, no connectivity.",
    solution: "Enabled transactions without smartphones at the last mile.",
  },
  {
    title: "Access to Banking",
    image: `${ASSET}/2026/02/What-problem-we-solve-4.png`,
    problem: "Banks far away — cash-to-digital access completely broken.",
    solution: "Built a BC network for deposits, withdrawals & account access locally.",
  },
  {
    title: "Enterprise Rural Collections",
    image: `${ASSET}/2026/02/What-problem-we-solve-2-1.png`,
    problem: "Enterprises struggled to collect payments from distributed geographies.",
    solution: "Seamless digital collections across last-mile locations with full tracking.",
  },
  {
    title: "MSME & SME Challenges",
    image: `${ASSET}/2026/02/What-problem-we-solve-2.png`,
    problem: "Payment collections and reconciliation break at scale, causing losses.",
    solution: "Payment & reconciliation infrastructure designed for scale from day one.",
  },
];

export const bankLogos = [
  { src: `${ASSET}/2026/01/Axis.png`, alt: "Axis Bank" },
  { src: `${ASSET}/2026/01/Fino.png`, alt: "Fino Payments Bank" },
  { src: `${ASSET}/2026/01/Kotak.png`, alt: "Kotak" },
  { src: `${ASSET}/2026/01/ICICI.png`, alt: "ICICI Bank" },
  { src: `${ASSET}/2026/01/IDFC.png`, alt: "IDFC First Bank" },
  { src: `${ASSET}/2026/01/Airtel.png`, alt: "Airtel Payments Bank" },
  { src: `${ASSET}/2026/01/NSDL.png`, alt: "NSDL" },
];

export const impactStats = [
  { value: "2.5M+", label: "Merchants", icon: "store" },
  { value: "1,00,000 Cr+", label: "Transaction Process", icon: "coins" },
  { value: "400+", label: "Enterprises client", icon: "building" },
  { value: "Pan-India", label: "Urban, Rural & Remote Markets", icon: "pin" },
];

export const leaders = [
  {
    name: "Pratyush Halen",
    line: "Ex Amdocs (Telecom) | Winner of USSD Payment Solution,",
    role: "Co-Founder and CEO",
    photo: `${ASSET}/2025/11/ba989dc5b742be6cafb82ff473407e219a10820e.png`,
    linkedin: "https://www.linkedin.com/in/pratyush-halen/",
  },
  {
    name: "Anuraag Agrawal",
    line: "5 US Patents | 27 Years of Experience",
    role: "Co-Founder and CTO",
    photo: `${ASSET}/2025/11/6f988ec30c993de5fc704d3899309078b0fde666.png`,
    linkedin: "https://www.linkedin.com/in/anuraagagrawal/",
  },
  {
    name: "Vikram Gupta",
    line: "Founder & MD Ivycap Ventures",
    role: "Board Member, Fingpay",
    photo: `${ASSET}/2025/11/ea46c2b9c17f037803d30c4a24ea8f2014786590.png`,
    linkedin: "https://www.linkedin.com/in/vikramgupta2/",
  },
  {
    name: "Rahul Joshi",
    line: "Former Banker | 27 years experience",
    role: "Board Member, Fingpay",
    photo: `${ASSET}/2025/11/654136e26c41d41dcf173a6143dd489f7d85a4f0.png`,
    linkedin: "https://www.linkedin.com/in/rahuljoshi-digitalbankingpaymentsexpert/",
  },
];

export const ecosystemStats = [
  { value: "Sub-2 Second", label: "Transaction Processing" },
  { value: "<99.99+", label: "Platform Uptime" },
  { value: "RBI-Authorised", label: "Payment Aggregator (Online & Physical)" },
  { value: "Built For High-Volume", label: "Mission-critical Operations" },
];

export const job = {
  title: "Business Development Manager – ERP",
  location: "Indore",
  mode: "On-site",
  type: "Permanent",
  experience: "3-5 Years",
  url: "https://www.fingpay.co.in/job/business-development-manager-erp/",
};

export const legalLinks = [
  { label: "Website Terms of use", href: "https://www.fingpay.co.in/privacy-policy-2/" },
  { label: "Terms and condition", href: "https://www.fingpay.co.in/terms_and_condition/" },
  { label: "Privacy Policy", href: "https://www.fingpay.co.in/privacy-policy/" },
  { label: "Services specific terms of use", href: "https://www.fingpay.co.in/services_specific_terms_of_use/" },
  { label: "Responsible Disclosure Policy", href: "https://www.fingpay.co.in/responsible_disclosure_policy/" },
  { label: "Grievance Redressal Policy", href: "https://www.fingpay.co.in/grievance_redressal_policy/" },
  { label: "RBI Integrated Ombudsman Scheme", href: "https://www.fingpay.co.in/rbi_integrated-_ombudsman_scheme/" },
  { label: "EPR Policy (Extended Producer Responsibility)", href: "https://www.fingpay.co.in/epr-policy/" },
  { label: "SDG Compliance (Sustainable Development Goals)", href: "https://www.fingpay.co.in/sdg-compliance/" },
];
