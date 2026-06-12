// EDIT-HERE: Services Configuration
// All services are defined here for easy editing
// Each service must have: title, slug, shortDescription, fullDescription, iconName, highlights

export const services = [
  {
    title: "DevOps Solutions / Development",
    slug: "devops-solutions",
    shortDescription:
      "Streamline your infrastructure with modern DevOps practices and continuous integration.",
    fullDescription:
      "We design and implement comprehensive DevOps solutions that automate your deployment pipelines, improve system reliability, and reduce time-to-market. Our expertise spans CI/CD tools, containerization, infrastructure-as-code, and cloud-native architectures.",
    iconName: "Zap",
    highlights: [
      "CI/CD Pipeline Automation",
      "Infrastructure as Code (IaC)",
      "Container Orchestration (Kubernetes)",
      "Monitoring & Observability",
      "Git Workflow Optimization",
      "Automated Testing Frameworks",
    ],
  },
  {
    title: "Staff Augmentation",
    slug: "staff-augmentation",
    shortDescription:
      "Scale your engineering team with experienced developers and specialists on demand.",
    fullDescription:
      "Access a pool of vetted, senior-level engineers and specialists. Whether you need specialized expertise for a project or permanent team expansion, we provide flexible staffing solutions that integrate seamlessly with your existing teams.",
    iconName: "Users",
    highlights: [
      "Senior Developer Placement",
      "Flexible Engagement Models",
      "Team Integration Support",
      "Knowledge Transfer Programs",
      "Specialized Skills Access",
      "Quick Onboarding Process",
    ],
  },
  {
    title: "Managed IT Services",
    slug: "managed-it-services",
    shortDescription:
      "Comprehensive IT management and support so you can focus on your business.",
    fullDescription:
      "From infrastructure monitoring to security management, we provide 24/7 managed IT services. Our proactive approach ensures system uptime, data security, and optimal performance while reducing operational overhead.",
    iconName: "Shield",
    highlights: [
      "24/7 System Monitoring",
      "Proactive Maintenance",
      "Security Management",
      "Patch Management",
      "Backup & Disaster Recovery",
      "Help Desk Support",
    ],
  },
  {
    title: "Cloud Solutions",
    slug: "cloud-solutions",
    shortDescription:
      "Migrate, optimize, and scale your applications on cloud platforms.",
    fullDescription:
      "We provide end-to-end cloud consulting services including architecture design, migration planning, cost optimization, and ongoing management. Multi-cloud expertise with AWS, Azure, and GCP.",
    iconName: "Cloud",
    highlights: [
      "Cloud Strategy & Planning",
      "Multi-Cloud Architecture",
      "Application Migration",
      "Cost Optimization",
      "Cloud Security",
      "Managed Cloud Services",
    ],
  },
  {
    title: "Full Stack Web Development",
    slug: "full-stack-development",
    shortDescription:
      "Build modern, scalable web applications with cutting-edge technologies.",
    fullDescription:
      "From concept to deployment, we develop robust, user-centric web applications using modern frameworks and best practices. React, Node.js, TypeScript, and cloud-native deployment.",
    iconName: "Code",
    highlights: [
      "Frontend Development",
      "Backend API Development",
      "Database Design",
      "Performance Optimization",
      "Responsive Design",
      "Progressive Web Apps",
    ],
  },
  {
    title: "Cyber Security",
    slug: "cyber-security",
    shortDescription:
      "Protect your business with comprehensive security solutions and consulting.",
    fullDescription:
      "We identify vulnerabilities, implement security controls, and establish best practices to protect your digital assets. From security audits to incident response, we keep your systems secure.",
    iconName: "Lock",
    highlights: [
      "Security Audits & Assessments",
      "Penetration Testing",
      "Compliance & Risk Management",
      "Incident Response",
      "Security Training",
      "Architecture Review",
    ],
  },
];

export type Service = (typeof services)[0];
