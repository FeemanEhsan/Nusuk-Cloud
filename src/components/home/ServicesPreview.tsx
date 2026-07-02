"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Globe, Smartphone, Brain, Compass, Plane, Headset, ArrowRight } from "lucide-react";

const services = [
  {
    icon: Brain,
    title: "AI & Automation",
    description: "Intelligent automation, AI integrations, and ML solutions that transform how your business operates.",
    href: "/services#ai-automation",
    color: "from-gold/10 to-gold-dark/5",
    iconColor: "text-gold",
  },
  {
    icon: Globe,
    title: "Web Development",
    description: "High-performance websites and web applications built with modern frameworks and optimized for conversions.",
    href: "/services#web-development",
    color: "from-emerald-500/10 to-emerald-600/5",
    iconColor: "text-emerald-400",
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and cross-platform iOS & Android applications delivering exceptional user experiences.",
    href: "/services#mobile-apps",
    color: "from-purple-500/10 to-purple-600/5",
    iconColor: "text-purple-400",
  },
  {
    icon: Compass,
    title: "Tour Packages",
    description: "Explore Our Curated Destinations & Tour Packages",
    href: "/services#tour-packages",
    color: "from-teal-500/10 to-teal-600/5",
    iconColor: "text-teal-400",
  },
  {
    icon: Plane,
    title: "Book Flights & Hotels",
    description: "Seamless Flight, Hotel, & Resort Bookings",
    href: "/services#flights-hotels",
    color: "from-sky-500/10 to-sky-600/5",
    iconColor: "text-sky-400",
  },
  {
    icon: Headset,
    title: "Call Center Services",
    description: "24/7 Inbound & Outbound Call Support",
    href: "/services#call-center",
    color: "from-rose-500/10 to-rose-600/5",
    iconColor: "text-rose-400",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function ServicesPreview() {
  return (
    <section className="py-28 bg-black-secondary relative overflow-hidden">
      {/* Subtle background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.04) 0%, transparent 60%)" }}
      />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            What We Build
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight"
          >
            End-to-End Technology{" "}
            <span className="text-gradient-gold">Services</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-base leading-relaxed"
          >
            From initial strategy to full-scale deployment, we cover every dimension of your
            digital evolution.
          </motion.p>
        </div>

        {/* Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <motion.div key={service.title} variants={cardVariants}>
                <Link
                  href={service.href}
                  className="group flex flex-col h-full p-7 rounded-2xl bg-black-primary border border-white/5 hover:border-gold/25 transition-all duration-400 hover:-translate-y-1 hover:shadow-[0_20px_60px_rgba(0,0,0,0.5),0_0_30px_rgba(212,175,55,0.08)]"
                >
                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon size={22} className={service.iconColor} />
                  </div>

                  {/* Content */}
                  <h3 className="text-white font-semibold text-lg mb-3 group-hover:text-gold transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed flex-1">
                    {service.description}
                  </p>

                  {/* Arrow */}
                  <div className="flex items-center gap-2 mt-6 text-gold/50 group-hover:text-gold text-sm font-medium transition-all duration-300">
                    Learn more
                    <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform duration-300" />
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </motion.div>

        {/* View all CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mt-12"
        >
          <Link
            href="/services"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-gold/25 text-gold text-sm font-semibold hover:bg-gold/5 hover:border-gold/50 transition-all duration-300 group"
          >
            Explore All Services
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
