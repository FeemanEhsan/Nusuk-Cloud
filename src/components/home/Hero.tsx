"use client";

import { useRef, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Calendar, ChevronDown } from "lucide-react";
import gsap from "gsap";

const floatingBadges = [
  { label: "React", x: "8%", y: "25%", delay: 0 },
  { label: "AWS", x: "88%", y: "20%", delay: 0.5 },
  { label: "Next.js", x: "5%", y: "72%", delay: 1 },
  { label: "AI/ML", x: "85%", y: "68%", delay: 0.8 },
  { label: "Docker", x: "50%", y: "88%", delay: 1.3 },
  { label: "Python", x: "25%", y: "15%", delay: 0.3 },
  { label: "Azure", x: "72%", y: "80%", delay: 1.6 },
];

const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "50+", label: "Enterprise Clients" },
  { value: "8+", label: "Years of Excellence" },
  { value: "99%", label: "Client Satisfaction" },
];

export default function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!titleRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hero-word",
        { opacity: 0, y: 60, rotationX: -30 },
        {
          opacity: 1,
          y: 0,
          rotationX: 0,
          duration: 0.9,
          stagger: 0.08,
          ease: "power4.out",
          delay: 0.3,
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-grid-pattern"
    >
      {/* Background orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full animate-pulse-glow"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.07) 0%, transparent 70%)" }}
        />
        <div
          className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/3 right-1/4 w-[350px] h-[350px] rounded-full"
          style={{ background: "radial-gradient(circle, rgba(212,175,55,0.04) 0%, transparent 70%)" }}
        />
      </div>

      {/* Floating tech badges */}
      {floatingBadges.map((badge) => (
        <motion.div
          key={badge.label}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.2 + badge.delay, duration: 0.5 }}
          className="absolute hidden lg:flex items-center px-3 py-1.5 rounded-full glass text-xs text-gray-400 font-medium border border-white/5 hover:border-gold/30 hover:text-gold-light transition-colors duration-300 cursor-default"
          style={{
            left: badge.x,
            top: badge.y,
            animation: `float ${7 + badge.delay}s ease-in-out infinite ${badge.delay}s`,
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold/60 mr-2" />
          {badge.label}
        </motion.div>
      ))}

      {/* Main content */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-gold/20 text-xs text-gold font-medium tracking-wider uppercase mb-8"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-gold animate-pulse" />
          Next-Generation Technology Partner
        </motion.div>

        {/* Headline */}
        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold leading-[1.05] tracking-tight mb-6 overflow-hidden"
          style={{ perspective: "1000px" }}
        >
          {"Building ".split("").map((_, i) => (
            <span key={i} className="hero-word inline-block" style={{ opacity: 0 }}>
              {"Building "[i]}
            </span>
          ))}
          <span className="inline-block mx-2" />
          {"Tomorrow's".split("").map((char, i) => (
            <span key={`t${i}`} className="hero-word text-gradient-gold inline-block" style={{ opacity: 0 }}>
              {char}
            </span>
          ))}
          <br className="hidden sm:block" />
          <span className="inline-block mx-2" />
          {"Technology".split("").map((char, i) => (
            <span key={`tech${i}`} className="hero-word inline-block" style={{ opacity: 0 }}>
              {char}
            </span>
          ))}
          <span className="inline-block mx-2" />
          {"Today".split("").map((char, i) => (
            <span key={`today${i}`} className="hero-word inline-block" style={{ opacity: 0 }}>
              {char}
            </span>
          ))}
        </h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.0 }}
          className="text-gray-400 text-lg sm:text-xl max-w-2xl mx-auto leading-relaxed mb-10"
        >
          Nusuk Cloud delivers world-class software development, cloud solutions, AI automation,
          and digital transformation services that help businesses innovate, scale, and succeed.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.2 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-16"
        >
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl bg-gradient-to-r from-gold to-gold-light text-black-primary hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-300 hover:-translate-y-0.5 group"
          >
            Start Your Project
            <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
          <Link
            href="/contact#schedule"
            className="inline-flex items-center justify-center gap-2 px-8 py-4 text-base font-semibold rounded-xl glass border border-gold/25 text-white hover:border-gold/50 hover:bg-gold/5 transition-all duration-300 hover:-translate-y-0.5"
          >
            <Calendar size={17} className="text-gold" />
            Schedule Consultation
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.4 }}
          className="grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl mx-auto"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-gradient-gold mb-1">{stat.value}</div>
              <div className="text-xs text-gray-500 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-gray-600 tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={18} className="text-gold/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
