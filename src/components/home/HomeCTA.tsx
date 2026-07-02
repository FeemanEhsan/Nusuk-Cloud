"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";

export default function HomeCTA() {
  return (
    <section className="py-24 bg-black-secondary relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute inset-0 animate-gradient"
          style={{
            background:
              "linear-gradient(135deg, rgba(212,175,55,0.06) 0%, rgba(0,0,0,0) 40%, rgba(212,175,55,0.04) 70%, rgba(0,0,0,0) 100%)",
            backgroundSize: "400% 400%",
          }}
        />
        {/* Grid */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(212,175,55,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.05) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* Center glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(ellipse, rgba(212,175,55,0.08) 0%, transparent 70%)" }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/25 text-xs text-gold font-medium tracking-wider uppercase mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          Ready to Get Started?
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6"
        >
          Let&apos;s Build Something{" "}
          <span className="text-gradient-gold">Extraordinary</span>{" "}
          Together
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-lg leading-relaxed mb-10 max-w-2xl mx-auto"
        >
          Whether you have a specific project in mind or just want to explore the possibilities,
          our team is ready to turn your vision into reality.
        </motion.p>

        {/* Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-gradient-to-r from-gold to-gold-light text-black-primary hover:shadow-[0_0_50px_rgba(212,175,55,0.5)] transition-all duration-300 hover:-translate-y-0.5 group"
          >
            Start Your Project
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <a
            href="mailto:info@nusukcloud.com"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl glass border border-white/10 text-white hover:border-gold/30 hover:text-gold transition-all duration-300 hover:-translate-y-0.5"
          >
            <Mail size={17} />
            Send us an Email
          </a>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-6 text-center"
        >
          {[
            { label: "Free Consultation" },
            { label: "No Commitment" },
            { label: "Response Within 24h" },
            { label: "NDA Available" },
          ].map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-gray-500 text-xs">
              <span className="w-1 h-1 rounded-full bg-gold/50" />
              {badge.label}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
