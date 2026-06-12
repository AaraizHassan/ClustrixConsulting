import type { Metadata } from "next";
import HeroSection from "@/components/HeroSection";
import ServicesPreview from "@/components/ServicesPreview";
import WhyClustrix from "@/components/WhyClustrix";
import ProcessSection from "@/components/ProcessSection";
import IndustriesPreview from "@/components/IndustriesPreview";
import CTASection from "@/components/CTASection";
import AnimatedBackground from "@/components/AnimatedBackground";

export const metadata: Metadata = {
  title: "Clustrix Consulting | Modern Technology Solutions",
  description:
    "Enterprise consulting and technology services for cloud, DevOps, cybersecurity, and team augmentation.",
};

export default function Home() {
  return (
    <>
      <AnimatedBackground />
      <HeroSection />
      <ServicesPreview />
      <WhyClustrix />
      <ProcessSection />
      <IndustriesPreview />
      <CTASection />
    </>
  );
}
