"use client";

import * as Icons from "lucide-react";
import type { Industry } from "@/edit-here/industries";
import { motion } from "framer-motion";
import React from "react";

interface IndustryCardProps {
  industry: Industry;
  index: number;
}

export default function IndustryCard({ industry, index }: IndustryCardProps) {
  // Get icon from lucide-react
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[industry.iconName] || Icons.Briefcase;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      className="glass-card p-6 hover:glow-border group"
    >
      {/* Icon */}
      <div className="mb-4 inline-block p-3 bg-cyan-500/20 rounded-lg group-hover:bg-cyan-500/30 transition-colors">
        {React.createElement(IconComponent, {
          size: 28,
          className: "text-cyan-600 dark:text-cyan-400",
        })}
      </div>

      {/* Title */}
      <h3 className="text-lg font-bold mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
        {industry.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-600 dark:text-slate-400">
        {industry.description}
      </p>
    </motion.div>
  );
}
