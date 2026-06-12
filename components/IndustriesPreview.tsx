"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import IndustryCard from "./IndustryCard";
import { industries } from "@/edit-here/industries";

export default function IndustriesPreview() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionHeading
          title="Industries We Serve"
          description="Tailored technology solutions for various sectors"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {industries.map((industry, index) => (
            <IndustryCard
              key={industry.title}
              industry={industry}
              index={index}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
