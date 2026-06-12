import type { Metadata } from "next";
import { services } from "@/edit-here/services";
import * as Icons from "lucide-react";
import React from "react";

export const metadata: Metadata = {
  title: "Services | Clustrix Consulting",
  description:
    "Comprehensive technology consulting services including DevOps, cloud solutions, cybersecurity, and more.",
};

export default function ServicesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-blue-500/10 to-transparent dark:from-blue-900/20">
        <div className="section-container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
            Our Services
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Comprehensive technology solutions to help your business thrive
          </p>
        </div>
      </section>

      {/* Services Detail Section */}
      <section className="section-padding">
        <div className="section-container">
          <div className="space-y-16">
            {services.map((service, index) => {
              // eslint-disable-next-line @typescript-eslint/no-explicit-any
              const IconComponent = (Icons as any)[service.iconName];
              const IconToRender = IconComponent || Icons.Zap;

              return (
                <div
                  key={service.slug}
                  id={service.slug}
                  className="scroll-mt-20"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">
                    {/* Icon and Title */}
                    <div className="md:col-span-1">
                      <div className="sticky top-24">
                        <div className="mb-4 inline-block p-4 bg-blue-500/20 rounded-lg">
                          {React.createElement(IconToRender, {
                            size: 40,
                            className: "text-blue-600 dark:text-blue-400",
                          })}
                        </div>
                        <h2 className="text-3xl font-bold mb-4">
                          {service.title}
                        </h2>
                      </div>
                    </div>

                    {/* Description and Highlights */}
                    <div className="md:col-span-2">
                      <p className="text-lg text-slate-600 dark:text-slate-400 mb-8">
                        {service.fullDescription}
                      </p>

                      {/* Highlights */}
                      <div>
                        <h3 className="text-xl font-bold mb-6">
                          Key Highlights
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {service.highlights.map((highlight, i) => (
                            <div key={i} className="flex items-start gap-3">
                              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-500/20 flex items-center justify-center mt-1">
                                <div className="w-2 h-2 rounded-full bg-blue-600 dark:bg-blue-400" />
                              </div>
                              <span className="text-slate-700 dark:text-slate-300">
                                {highlight}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Divider */}
                  {index < services.length - 1 && (
                    <div className="mt-16 border-t border-light-border dark:border-dark-border" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-light-card/50 dark:bg-dark-card/20">
        <div className="section-container text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to get started?</h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Contact us today to discuss how we can help your organization
            achieve its technology goals.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            Get in Touch
          </a>
        </div>
      </section>
    </div>
  );
}
