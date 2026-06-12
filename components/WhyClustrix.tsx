"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { CheckCircle } from "lucide-react";

export default function WhyClustrix() {
  const reasons = [
    {
      title: "Senior Technical Expertise",
      description:
        "Our team consists of experienced engineers and architects with deep knowledge across cloud, DevOps, and security domains.",
    },
    {
      title: "Scalable Cloud and DevOps Delivery",
      description:
        "We design and implement infrastructure solutions that scale with your business, from startups to enterprises.",
    },
    {
      title: "Secure and Reliable Systems",
      description:
        "Security and reliability are built into everything we do, ensuring your systems are protected and always available.",
    },
    {
      title: "Flexible Support for Growing Teams",
      description:
        "Whether you need full-time staff augmentation or project-based consulting, we adapt to your needs.",
    },
  ];

  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionHeading
          title="Why Clustrix Consulting"
          description="We combine expertise with flexibility to deliver results"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {reasons.map((reason, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex gap-4"
            >
              <div className="flex-shrink-0">
                <CheckCircle className="w-6 h-6 text-blue-600 dark:text-blue-400 mt-1" />
              </div>
              <div>
                <h3 className="text-lg font-bold mb-2">{reason.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
