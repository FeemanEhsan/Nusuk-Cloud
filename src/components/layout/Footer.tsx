"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";

function LinkedinIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function InstagramIcon({ size = 15 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

const services = [
  { label: "Web Development", href: "/services#web-development" },
  { label: "Mobile Apps", href: "/services#mobile-apps" },
  { label: "AI & Automation", href: "/services#ai-automation" },
  { label: "Tour Packages", href: "/services#tour-packages" },
  { label: "Flights & Hotels", href: "/services#flights-hotels" },
  { label: "Call Center Services", href: "/services#call-center" },
];

const company = [
  { label: "About Us", href: "/about" },
  { label: "Careers", href: "/careers" },
  { label: "Contact Us", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="bg-black-secondary border-t border-white/5 pt-20 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6 group w-fit">
              <Image
                src="/logo.jpg"
                alt="Nusuk Cloud"
                width={36}
                height={36}
                className="w-9 h-9 rounded-lg object-contain"
              />
              <div className="flex flex-col leading-tight">
                <span className="text-white font-bold text-base tracking-wide">NUSUK</span>
                <span className="text-gold text-xs tracking-[0.2em] font-medium">CLOUD</span>
              </div>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-sm mb-8">
              Building tomorrow&apos;s technology today. We deliver world-class software development,
              cloud solutions, AI automation, and digital transformation services.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <a
                href="mailto:info@nusukcloud.com"
                className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors text-sm group"
              >
                <Mail size={15} className="text-gold/70 group-hover:text-gold transition-colors" />
                info@nusukcloud.com
              </a>
              <a
                href="tel:+923217854838"
                className="flex items-center gap-3 text-gray-400 hover:text-gold transition-colors text-sm group"
              >
                <Phone size={15} className="text-gold/70 group-hover:text-gold transition-colors" />
                0321 7854838
              </a>
              <div className="flex items-start gap-3 text-gray-400 text-sm">
                <MapPin size={15} className="text-gold/70 mt-0.5 flex-shrink-0" />
                <span>K2 Block, Wapda Town Phase 1<br />Lahore, Pakistan</span>
              </div>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Services
            </h3>
            <ul className="space-y-3">
              {services.map((s) => (
                <li key={s.href}>
                  <Link
                    href={s.href}
                    className="text-gray-400 hover:text-gold text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/30 group-hover:bg-gold transition-colors" />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-6">
              Company
            </h3>
            <ul className="space-y-3 mb-8">
              {company.map((c) => (
                <li key={c.href}>
                  <Link
                    href={c.href}
                    className="text-gray-400 hover:text-gold text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-gold/30 group-hover:bg-gold transition-colors" />
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Social */}
            <h3 className="text-white font-semibold text-sm tracking-wider uppercase mb-4">
              Follow Us
            </h3>
            <div className="flex gap-3">
              <motion.a
                href="https://linkedin.com/company/nusukcloud"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/30 transition-colors duration-200"
              >
                <LinkedinIcon size={15} />
              </motion.a>
              <motion.a
                href="https://instagram.com/nusukcloud"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                className="w-9 h-9 rounded-lg glass flex items-center justify-center text-gray-400 hover:text-gold hover:border-gold/30 transition-colors duration-200"
              >
                <InstagramIcon size={15} />
              </motion.a>
            </div>
          </div>
        </div>

        {/* CTA Banner */}
        <div className="rounded-2xl p-8 mb-12 text-center"
          style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.08) 0%, rgba(212,175,55,0.03) 50%, rgba(212,175,55,0.08) 100%)", border: "1px solid rgba(212,175,55,0.15)" }}>
          <p className="text-white font-semibold text-lg mb-2">Ready to transform your business?</p>
          <p className="text-gray-400 text-sm mb-5">Let&apos;s build something extraordinary together.</p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-2.5 text-sm font-semibold rounded-lg bg-gradient-to-r from-gold to-gold-light text-black-primary hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] transition-all duration-300"
          >
            Start a Project <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-8">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} Nusuk Cloud. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="text-gray-500 hover:text-gray-300 text-xs transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
