import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/edit-here/siteConfig";

export const metadata: Metadata = {
  title: "Contact | Clustrix Consulting",
  description:
    "Get in touch with Clustrix Consulting. We'd love to hear from you.",
};

export default function ContactPage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-b from-blue-500/10 to-transparent dark:from-blue-900/20">
        <div className="section-container text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-blue-900 dark:text-white">
            Get in Touch
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto">
            We&rsquo;re here to help. Reach out and let&rsquo;s discuss your technology
            needs.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding">
        <div className="section-container">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {/* Email */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-950 rounded-lg">
                  <Mail className="w-6 h-6 text-blue-700 dark:text-blue-300" />
                </div>
                <h3 className="text-lg font-bold">Email</h3>
              </div>
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400 break-all"
              >
                {siteConfig.email}
              </a>
            </div>

            {/* Phone */}
            <div className="glass-card p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-teal-100 dark:bg-teal-950 rounded-lg">
                  <Phone className="w-6 h-6 text-teal-700 dark:text-teal-300" />
                </div>
                <h3 className="text-lg font-bold">Phone</h3>
              </div>
              <a
                href={`tel:${siteConfig.phone}`}
                className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
              >
                {siteConfig.phone}
              </a>
            </div>

            {/* Address */}
            <div className="glass-card p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="p-3 bg-green-100 dark:bg-green-950 rounded-lg">
                  <MapPin className="w-6 h-6 text-green-700 dark:text-green-300" />
                </div>
                <h3 className="text-lg font-bold">Address</h3>
              </div>
              <p className="text-slate-600 dark:text-slate-400">
                {siteConfig.address}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Response Time Section */}
      <section className="section-padding bg-light-card/50 dark:bg-dark-card/20">
        <div className="section-container max-w-2xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Get in Touch</h2>
          <p className="text-slate-600 dark:text-slate-400 mb-6">
            Reach out using any of the contact methods above. Our team will get
            back to you as soon as possible to discuss your technology needs
            and how we can help your business grow.
          </p>
          <p className="text-slate-600 dark:text-slate-400">
            For urgent matters, please call us directly at{" "}
            <a
              href={`tel:${siteConfig.phone}`}
              className="font-semibold text-blue-700 dark:text-blue-400 hover:underline"
            >
              {siteConfig.phone}
            </a>
            .
          </p>
        </div>
      </section>
    </div>
  );
}