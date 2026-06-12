"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function CTASection() {
  return (
    <section className="section-padding bg-blue-900 dark:bg-slate-900">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center text-white max-w-2xl mx-auto"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Ready to modernize your technology stack?
          </h2>
          <p className="text-lg mb-8 text-blue-100 dark:text-slate-300">
            Let&rsquo;s work together to build secure, scalable solutions for your
            business.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-3 bg-white text-blue-900 rounded-md font-semibold hover:bg-blue-50 transition-colors"
          >
            Contact Clustrix
            <ArrowRight size={20} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
