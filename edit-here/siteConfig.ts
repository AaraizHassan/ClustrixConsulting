// EDIT-HERE: Site Configuration
// This file contains all the main company information that can be easily edited
// Do not modify this comment style or file structure

export const siteConfig = {
  // Company Information
  companyName: "Clustrix Consulting",
  tagline: "Modern Technology Solutions for Your Digital Future",
  shortDescription:
    "Enterprise consulting and technology services for cloud, DevOps, security, and team augmentation",
  
  // Contact Information - EDIT THESE VALUES
  email: "info@clustrixconsulting.com",
  phone: "+1 (555) 123-4567",
  address: "123 Tech Boulevard, San Francisco, CA 94105, USA",
  
  // Logo and Branding
  logoPath: "/logo/clustrix-logo.svg",
  logoAlt: "Clustrix Consulting Logo",
  favicon: "/favicon.ico",
  
  // Footer
  footerText: "© 2026 Clustrix Consulting. All rights reserved.",
  
  // Social Links
  socialLinks: {
    linkedin: "https://linkedin.com/company/clustrix-consulting",
    twitter: "https://twitter.com/clustrixtech",
    github: "https://github.com/clustrix",
    email: "info@clustrixconsulting.com",
  },
  
  // Call-to-Action Text
  primaryCTA: "Explore Our Services",
  contactCTA: "Get in Touch",
  
  // SEO
  siteUrl: "https://clustrixconsulting.com",
  siteTitle: "Clustrix Consulting | Enterprise Technology Solutions",
  siteDescription:
    "Professional consulting services for DevOps, cloud infrastructure, cybersecurity, and digital transformation. Enterprise-grade solutions with expert support.",
};

export type SiteConfig = typeof siteConfig;
