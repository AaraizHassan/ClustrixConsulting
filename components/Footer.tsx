"use client";

import Link from "next/link";
import { Mail, Phone, MapPin } from "lucide-react";
import { siteConfig } from "@/edit-here/siteConfig";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-light-card dark:bg-dark-card border-t border-light-border dark:border-dark-border">
      <div className="section-container py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Company Info */}
          <div>
            <h3 className="font-bold text-lg mb-4 text-gradient">
              {siteConfig.companyName}
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4">
              {siteConfig.shortDescription}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link
                  href="/services"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/industries"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Industries
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="text-slate-600 dark:text-slate-400 hover:text-blue-600 dark:hover:text-blue-400"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                <Mail size={16} />
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {siteConfig.email}
                </a>
              </li>
              <li className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                <Phone size={16} />
                <a
                  href={`tel:${siteConfig.phone}`}
                  className="hover:text-blue-600 dark:hover:text-blue-400"
                >
                  {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-start space-x-2 text-slate-600 dark:text-slate-400">
                <MapPin size={16} className="mt-1 flex-shrink-0" />
                <span>{siteConfig.address}</span>
              </li>
            </ul>
          </div>


        </div>

        {/* Bottom bar */}
        <div className="border-t border-light-border dark:border-dark-border pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-slate-600 dark:text-slate-400">
          <p>
            &copy; {currentYear} {siteConfig.companyName}. All rights reserved.
          </p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <Link
              href="/privacy"
              className="hover:text-blue-600 dark:hover:text-blue-400"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="hover:text-blue-600 dark:hover:text-blue-400"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
