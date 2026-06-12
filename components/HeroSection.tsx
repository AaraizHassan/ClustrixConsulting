"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/edit-here/siteConfig";

export default function HeroSection() {
  return (
    <section className="relative section-padding overflow-hidden">
      <div className="section-container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="mb-6 text-5xl md:text-6xl font-bold text-blue-900 dark:text-white leading-tight"
          >
            Enterprise Technology Consulting
          </motion.h1>

          {/* Supporting text */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-xl text-slate-600 dark:text-slate-300 mb-8 max-w-2xl mx-auto"
          >
            {siteConfig.shortDescription}
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          >
            <Link
              href="/services"
              className="px-8 py-4 bg-blue-700 hover:bg-blue-800 text-white rounded-md font-semibold flex items-center gap-2 transition-colors"
            >
              {siteConfig.primaryCTA}
              <ArrowRight size={20} />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 border-2 border-blue-700 dark:border-blue-600 text-blue-700 dark:text-blue-400 hover:bg-blue-700/5 rounded-md font-semibold transition-colors"
            >
              {siteConfig.contactCTA}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
