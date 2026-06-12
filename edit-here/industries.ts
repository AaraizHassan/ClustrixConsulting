// EDIT-HERE: Industries Configuration
// Define which industries Clustrix Consulting serves

export const industries = [
  {
    title: "SaaS and Technology",
    description:
      "We help SaaS companies build scalable platforms, implement robust DevOps practices, and accelerate growth through modern infrastructure.",
    iconName: "Rocket",
  },
  {
    title: "Healthcare",
    description:
      "Secure, compliant technology solutions for healthcare organizations. HIPAA compliance, secure data handling, and reliable systems.",
    iconName: "Heart",
  },
  {
    title: "Finance and FinTech",
    description:
      "High-security, high-performance solutions for financial services and fintech startups. Compliance expertise and secure infrastructure.",
    iconName: "TrendingUp",
  },
  {
    title: "Startups",
    description:
      "Help early-stage companies build their technology foundation, scale infrastructure, and establish best practices from day one.",
    iconName: "Lightbulb",
  },
  {
    title: "Enterprise Teams",
    description:
      "Digital transformation and modern technology adoption for established enterprises. Legacy system modernization and cloud migration.",
    iconName: "Building2",
  },
  {
    title: "Professional Services",
    description:
      "Technology enablement for consulting firms, legal tech, and professional service providers. Secure collaboration and workflow solutions.",
    iconName: "Briefcase",
  },
];

export type Industry = (typeof industries)[0];
