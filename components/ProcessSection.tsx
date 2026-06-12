"use client";

import { motion } from "framer-motion";
import SectionHeading from "./SectionHeading";
import { ArrowRight } from "lucide-react";

export default function ProcessSection() {
  const steps = [
    {
      number: "01",
      title: "Discover",
      description:
        "We analyze your current technology stack, processes, and goals to understand your unique challenges.",
    },
    {
      number: "02",
      title: "Design",
      description:
        "Our experts create a tailored solution architecture that aligns with your business objectives.",
    },
    {
      number: "03",
      title: "Build",
      description:
        "We implement the solution with best practices, ensuring quality, security, and performance.",
    },
    {
      number: "04",
      title: "Support",
      description:
        "We provide ongoing support, monitoring, and optimization to ensure sustained success.",
    },
  ];

  return (
    <section className="section-padding bg-light-card/50 dark:bg-dark-card/20">
      <div className="section-container">
        <SectionHeading
          title="Our Process"
          description="A proven methodology for successful technology implementations"
        />

        <div className="relative">
          {/* Connection line - hidden on mobile */}
          <div className="hidden lg:block absolute top-1/4 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 opacity-20 -z-10" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                viewport={{ once: true }}
                className="relative"
              >
                {/* Step number circle */}
                <div className="mb-6">
                  <div className="relative w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center z-10">
                    <span className="text-2xl font-bold text-white">
                      {step.number}
                    </span>
                  </div>
                </div>

                {/* Card */}
                <div className="glass-card p-6">
                  <h3 className="text-xl font-bold mb-3">{step.title}</h3>
                  <p className="text-slate-600 dark:text-slate-400 text-sm">
                    {step.description}
                  </p>
                </div>

                {/* Arrow - hidden on last item and mobile */}
                {index < steps.length - 1 && (
                  <div className="hidden lg:flex absolute -right-4 top-8 z-20">
                    <ArrowRight className="text-blue-500 opacity-50" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
