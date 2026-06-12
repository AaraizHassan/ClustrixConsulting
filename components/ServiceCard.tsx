"use client";

import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import Link from "next/link";
import type { Service } from "@/edit-here/services";
import React from "react";

interface ServiceCardProps {
  service: Service;
  index: number;
}

export default function ServiceCard({ service, index }: ServiceCardProps) {
  // Get icon from lucide-react
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const IconComponent = (Icons as any)[service.iconName] || Icons.Zap;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="glass-card p-6 hover:glow-border group cursor-pointer"
    >
      {/* Icon */}
      <div className="mb-4 inline-block p-3 bg-blue-100 dark:bg-blue-950 rounded-lg group-hover:bg-blue-200 dark:group-hover:bg-blue-900 transition-colors">
        {React.createElement(IconComponent, {
          size: 28,
          className: "text-blue-700 dark:text-blue-300",
        })}
      </div>

      {/* Title */}
      <h3 className="text-xl font-bold mb-2 text-slate-900 dark:text-white">
        {service.title}
      </h3>

      {/* Description */}
      <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
        {service.shortDescription}
      </p>

      {/* Highlights */}
      <ul className="space-y-1 mb-6 text-xs text-slate-600 dark:text-slate-400">
        {service.highlights.slice(0, 3).map((highlight, i) => (
          <li key={i} className="flex items-center">
            <span className="inline-block w-1.5 h-1.5 bg-blue-500 rounded-full mr-2" />
            {highlight}
          </li>
        ))}
      </ul>

      {/* Link */}
      <Link
        href={`/services#${service.slug}`}
        className="inline-flex items-center text-blue-700 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 font-semibold text-sm transition-colors"
      >
        Learn more →
      </Link>
    </motion.div>
  );
}
