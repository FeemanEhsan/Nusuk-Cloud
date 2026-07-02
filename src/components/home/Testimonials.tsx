"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    quote:
      "Nusuk Cloud transformed our legacy infrastructure into a modern cloud-native platform in record time. Their team is exceptionally skilled and proactive — they felt like an extension of our own engineering department.",
    name: "Michael Thompson",
    title: "CTO",
    company: "FinTech Dynamics",
    initials: "MT",
    color: "from-blue-500 to-cyan-500",
  },
  {
    quote:
      "The AI automation solution they built for us reduced manual processing by 85% and saved us hundreds of hours per month. The ROI was visible within the first quarter. I can't recommend them enough.",
    name: "Sarah Al-Mansouri",
    title: "VP of Operations",
    company: "GlobalTrade Co.",
    initials: "SA",
    color: "from-gold to-gold-light",
  },
  {
    quote:
      "We had a complex mobile app with very specific requirements. Nusuk Cloud delivered a polished, high-performance product that our users love. Their attention to detail and communication throughout the project was outstanding.",
    name: "David Chen",
    title: "Founder & CEO",
    company: "HealthTech Innovations",
    initials: "DC",
    color: "from-purple-500 to-pink-500",
  },
];

export default function Testimonials() {
  return (
    <section className="py-28 bg-black-primary relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 100%, rgba(212,175,55,0.05) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Client Stories
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight"
          >
            Trusted by{" "}
            <span className="text-gradient-gold">Industry Leaders</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-base"
          >
            Don&apos;t take our word for it — hear from the businesses we&apos;ve helped transform.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="relative p-7 rounded-2xl bg-black-secondary border border-white/5 hover:border-gold/20 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.4),0_0_30px_rgba(212,175,55,0.05)] group flex flex-col"
            >
              {/* Quote icon */}
              <div className="absolute top-6 right-6 opacity-20 group-hover:opacity-40 transition-opacity duration-300">
                <Quote size={32} className="text-gold fill-gold" />
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-5">
                {Array.from({ length: 5 }).map((_, si) => (
                  <Star key={si} size={14} className="text-gold fill-gold" />
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-400 text-sm leading-relaxed flex-1 mb-6 italic">
                &ldquo;{t.quote}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3 border-t border-white/5 pt-5">
                <div
                  className={`w-10 h-10 rounded-full bg-gradient-to-br ${t.color} flex items-center justify-center text-white text-xs font-bold flex-shrink-0`}
                >
                  {t.initials}
                </div>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-gray-500 text-xs">
                    {t.title}, {t.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
