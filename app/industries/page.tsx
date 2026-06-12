import type { Metadata } from "next";
import IndustryCard from "@/components/IndustryCard";
import SectionHeading from "@/components/SectionHeading";
import { industries } from "@/edit-here/industries";

export const metadata: Metadata = {
  title: "Industries | Clustrix Consulting",
  description:
    "We serve various industries including SaaS, healthcare, finance, startups, enterprises, and professional services.",
};

export default function IndustriesPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-blue-500/10 to-transparent dark:from-blue-900/20">
        <div className="section-container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gradient">
            Industries We Serve
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
            Tailored technology solutions for diverse sectors and business models
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {industries.map((industry, index) => (
              <IndustryCard
                key={industry.title}
                industry={industry}
                index={index}
              />
            ))}
          </div>

          {/* Detailed descriptions */}
          <div className="max-w-3xl mx-auto mt-16 pt-16 border-t border-light-border dark:border-dark-border">
            <SectionHeading
              title="Industry Expertise"
              description="We understand the unique challenges of each sector"
            />

            <div className="space-y-12">
              {industries.map((industry) => (
                <div key={industry.title}>
                  <h3 className="text-2xl font-bold mb-3">{industry.title}</h3>
                  <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
                    {industry.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us for Your Industry */}
      <section className="section-padding bg-light-card/50 dark:bg-dark-card/20">
        <div className="section-container max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-8 text-center">
            Why Choose Clustrix for Your Industry
          </h2>
          <div className="space-y-6">
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-2">Deep Sector Knowledge</h3>
              <p className="text-slate-600 dark:text-slate-400">
                We understand the regulatory, security, and operational
                requirements specific to your industry.
              </p>
            </div>
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-2">Proven Track Record</h3>
              <p className="text-slate-600 dark:text-slate-400">
                We have successfully delivered solutions across multiple
                industries and scale levels.
              </p>
            </div>
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-2">Compliance Expertise</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Whether it&rsquo;s HIPAA, GDPR, SOC 2, or other standards, we build
                compliance into your solutions.
              </p>
            </div>
            <div className="glass-card p-6">
              <h3 className="text-xl font-bold mb-2">Best Practices</h3>
              <p className="text-slate-600 dark:text-slate-400">
                We bring industry best practices and emerging technologies to
                give you a competitive edge.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="section-container text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to transform your technology?
          </h2>
          <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-2xl mx-auto">
            Let&rsquo;s discuss how we can help your organization leverage modern
            technology to achieve your industry goals.
          </p>
          <a
            href="/contact"
            className="inline-block px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors"
          >
            Schedule a Consultation
          </a>
        </div>
      </section>
    </div>
  );
}
