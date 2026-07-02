"use client";

import { motion } from "framer-motion";
import { Shield, Zap, Globe, GitBranch, Award, HeartHandshake } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Expert Development Team",
    description: "Senior engineers and architects with deep expertise across the full technology spectrum.",
  },
  {
    icon: Zap,
    title: "Modern Technology Stack",
    description: "We use the latest, battle-tested frameworks and tools to build future-proof solutions.",
  },
  {
    icon: Shield,
    title: "Enterprise Security",
    description: "Security-first architecture with compliance, encryption, and penetration-tested codebases.",
  },
  {
    icon: GitBranch,
    title: "Agile Development",
    description: "Iterative delivery with sprint reviews, demos, and transparent progress at every step.",
  },
  {
    icon: Globe,
    title: "Global Standards",
    description: "ISO-aligned processes, international best practices, and scalable global infrastructure.",
  },
  {
    icon: HeartHandshake,
    title: "Long-Term Support",
    description: "We stay with you beyond launch — maintenance, updates, and strategic evolution included.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="py-28 bg-black-primary relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 80% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Text */}
          <div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            >
              Why Nusuk Cloud
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6"
            >
              The Partner That{" "}
              <span className="text-gradient-gold">Delivers</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-gray-400 text-base leading-relaxed mb-8"
            >
              We&apos;re not just a vendor — we&apos;re a long-term technology partner committed to your
              growth. Our team combines technical depth with business acumen to build solutions
              that actually move the needle.
            </motion.p>

            {/* Accent line */}
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "80px" }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="h-px bg-gradient-to-r from-gold to-transparent mb-8"
            />

            {/* Highlights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="grid grid-cols-2 gap-4"
            >
              {[
                { label: "Projects Delivered", value: "200+" },
                { label: "Client Retention", value: "96%" },
                { label: "Technologies", value: "40+" },
                { label: "Countries Served", value: "15+" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="p-4 rounded-xl"
                  style={{ background: "rgba(212,175,55,0.06)", border: "1px solid rgba(212,175,55,0.12)" }}
                >
                  <div className="text-2xl font-bold text-gradient-gold mb-1">{item.value}</div>
                  <div className="text-gray-500 text-xs">{item.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right: Reason cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {reasons.map((reason, i) => {
              const Icon = reason.icon;
              return (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-5 rounded-xl bg-black-secondary border border-white/5 hover:border-gold/20 transition-all duration-300 group hover:-translate-y-0.5"
                >
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: "rgba(212,175,55,0.1)" }}>
                    <Icon size={18} className="text-gold" />
                  </div>
                  <h3 className="text-white font-semibold text-sm mb-2 group-hover:text-gold transition-colors duration-300">
                    {reason.title}
                  </h3>
                  <p className="text-gray-500 text-xs leading-relaxed">
                    {reason.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
