"use client";

import { motion } from "framer-motion";
import { services } from "@/edit-here/services";
import SectionHeading from "./SectionHeading";
import ServiceCard from "./ServiceCard";

export default function ServicesPreview() {
  return (
    <section className="section-padding bg-light-card/50 dark:bg-dark-card/20">
      <div className="section-container">
        <SectionHeading
          title="Our Services"
          description="Comprehensive technology consulting and development services"
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <ServiceCard key={service.slug} service={service} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
