"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Globe, Smartphone, Brain, Compass, Plane, Headset,
  CheckCircle2, ArrowRight, Layers, Server, Code2, BarChart3,
} from "lucide-react";

const services = [
  {
    id: "ai-automation",
    icon: Brain,
    title: "AI & Automation",
    subtitle: "Intelligent Systems That Work For You",
    description:
      "We build AI-powered solutions that automate workflows, extract insights from data, and create personalized experiences. From LLM integrations to custom ML model training, we bring AI from concept to production.",
    benefits: [
      "LLM & GPT integration",
      "Business process automation (RPA)",
      "Predictive analytics & ML models",
      "Natural Language Processing",
      "Computer Vision solutions",
    ],
    technologies: ["Python", "TensorFlow", "OpenAI API", "LangChain", "Hugging Face", "FastAPI", "Airflow"],
    process: ["Use Case Analysis", "Data Assessment", "Model Selection", "Training & Tuning", "Integration", "Monitoring"],
    color: "from-gold/15 to-gold-dark/5",
    iconBg: "rgba(212,175,55,0.15)",
    iconColor: "#D4AF37",
  },
  {
    id: "web-development",
    icon: Globe,
    title: "Web Development",
    subtitle: "High-Performance Web Experiences",
    description:
      "We create modern, fast, and conversion-optimized websites and web applications. Whether it's a corporate site, e-commerce platform, or complex SaaS dashboard, we deliver pixel-perfect experiences that perform at scale.",
    benefits: [
      "Mobile-first, responsive design",
      "Core Web Vitals optimized",
      "SEO best practices built-in",
      "CMS integration (Sanity, Contentful)",
      "Analytics and conversion tracking",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "GraphQL", "Vercel", "Sanity"],
    process: ["Design & UX", "Frontend Build", "Backend Integration", "Performance Audit", "Launch", "Growth"],
    color: "from-emerald-500/15 to-emerald-600/5",
    iconBg: "rgba(72,187,120,0.12)",
    iconColor: "#48BB78",
  },
  {
    id: "mobile-apps",
    icon: Smartphone,
    title: "Mobile App Development",
    subtitle: "Apps Users Love to Use",
    description:
      "We design and develop native iOS and Android applications, as well as cross-platform solutions using React Native and Flutter. Our mobile apps are built for performance, reliability, and exceptional user experience.",
    benefits: [
      "Native iOS & Android development",
      "Cross-platform (React Native / Flutter)",
      "App Store & Play Store submission",
      "Offline-first capabilities",
      "Push notifications & analytics",
    ],
    technologies: ["React Native", "Flutter", "Swift", "Kotlin", "Firebase", "Expo", "Fastlane"],
    process: ["UX Research", "UI Design", "Development", "Beta Testing", "Store Submission", "Updates"],
    color: "from-purple-500/15 to-purple-600/5",
    iconBg: "rgba(159,122,234,0.12)",
    iconColor: "#9F7AEA",
  },
  {
    id: "tour-packages",
    icon: Compass,
    title: "Tour Packages",
    subtitle: "Explore Our Curated Destinations & Tour Packages",
    description:
      "We craft handpicked tour packages and itineraries that turn your travel dreams into unforgettable journeys — from short getaways to multi-country adventures, tailored to your pace, budget, and interests.",
    benefits: [
      "Handpicked destinations across the globe",
      "Custom multi-day itineraries",
      "Group, family & solo travel options",
      "Local guides & curated experiences",
      "Flexible customization to your budget",
    ],
    techLabel: "Popular Destinations",
    technologies: ["Bali", "Dubai", "Maldives", "Istanbul", "Paris", "Umrah & Hajj", "Santorini"],
    process: ["Consultation", "Itinerary Design", "Booking & Confirmation", "Pre-Trip Briefing", "Travel Days", "Feedback & Support"],
    color: "from-teal-500/15 to-teal-600/5",
    iconBg: "rgba(45,212,191,0.12)",
    iconColor: "#2DD4BF",
  },
  {
    id: "flights-hotels",
    icon: Plane,
    title: "Book Flights & Hotels",
    subtitle: "Seamless Flight, Hotel, & Resort Bookings",
    description:
      "From economy fares to luxury resorts, we handle end-to-end flight, hotel, and resort bookings — comparing the best deals across airlines and properties so you get comfort and value in one seamless booking.",
    benefits: [
      "Best-fare flight search across airlines",
      "Hotel & resort reservations worldwide",
      "Group & corporate booking discounts",
      "Flexible date and fare options",
      "Instant e-tickets & confirmations",
    ],
    techLabel: "Partner Networks",
    technologies: ["Emirates", "Qatar Airways", "Marriott", "Hilton", "Booking.com", "Amadeus GDS"],
    process: ["Search & Compare", "Select Best Fare", "Secure Payment", "Instant Confirmation", "Itinerary Delivery", "Travel-Day Support"],
    color: "from-sky-500/15 to-sky-600/5",
    iconBg: "rgba(56,189,248,0.12)",
    iconColor: "#38BDF8",
  },
  {
    id: "call-center",
    icon: Headset,
    title: "Call Center Services",
    subtitle: "24/7 Inbound & Outbound Call Support",
    description:
      "We run round-the-clock call center operations for businesses of every size — from customer support and helpdesk services to outbound sales and appointment scheduling — backed by trained agents and modern contact center technology.",
    benefits: [
      "Inbound customer support & helpdesk",
      "Outbound sales & telemarketing",
      "Multilingual agents, available 24/7",
      "Call recording, monitoring & QA",
      "CRM & ticketing system integration",
    ],
    techLabel: "Channels Covered",
    technologies: ["Voice", "Live Chat", "Email", "WhatsApp", "SMS"],
    process: ["Onboarding & Scripting", "Agent Training", "Go-Live", "Quality Monitoring", "Reporting & Insights", "Continuous Optimization"],
    color: "from-rose-500/15 to-rose-600/5",
    iconBg: "rgba(251,113,133,0.12)",
    iconColor: "#FB7185",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
};

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-black-primary">
      {/* Hero */}
      <section className="pt-36 pb-20 relative overflow-hidden bg-grid-pattern">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 60%)" }}
        />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Our Services
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Technology Services That{" "}
            <span className="text-gradient-gold">Drive Results</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            From strategy to execution, we cover the full spectrum of technology services —
            each delivered with precision, expertise, and an unwavering commitment to your success.
          </motion.p>
        </div>
      </section>

      {/* Services */}
      <section className="pb-28">
        <div className="max-w-7xl mx-auto px-6">
          <div className="space-y-8">
            {services.map((service, i) => {
              const Icon = service.icon;
              const isEven = i % 2 === 0;
              return (
                <motion.div
                  id={service.id}
                  key={service.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.7 }}
                  className="rounded-3xl border border-white/5 hover:border-gold/15 transition-all duration-500 overflow-hidden"
                  style={{ background: "#0e0e0e" }}
                >
                  <div className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-0`}>
                    {/* Content */}
                    <div className="flex-1 p-10 lg:p-14">
                      {/* Icon + title */}
                      <div className="flex items-center gap-4 mb-6">
                        <div
                          className="w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0"
                          style={{ background: service.iconBg }}
                        >
                          <Icon size={26} style={{ color: service.iconColor }} />
                        </div>
                        <div>
                          <p className="text-xs font-semibold tracking-[0.15em] uppercase mb-1" style={{ color: service.iconColor }}>
                            {service.subtitle}
                          </p>
                          <h2 className="text-2xl font-bold text-white">{service.title}</h2>
                        </div>
                      </div>

                      <p className="text-gray-400 text-base leading-relaxed mb-8">
                        {service.description}
                      </p>

                      {/* Benefits */}
                      <h3 className="text-white font-semibold text-sm mb-4">What&apos;s Included</h3>
                      <ul className="space-y-2.5 mb-8">
                        {service.benefits.map((b) => (
                          <li key={b} className="flex items-start gap-3 text-gray-400 text-sm">
                            <CheckCircle2 size={16} className="mt-0.5 flex-shrink-0" style={{ color: service.iconColor }} />
                            {b}
                          </li>
                        ))}
                      </ul>

                      <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-gold to-gold-light text-black-primary hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all duration-300 group"
                      >
                        Get a Quote
                        <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-300" />
                      </Link>
                    </div>

                    {/* Side panel */}
                    <div
                      className="lg:w-80 xl:w-96 p-10 lg:p-12 flex flex-col gap-8 border-t lg:border-t-0 border-white/5"
                      style={{ background: `linear-gradient(135deg, ${service.iconBg} 0%, transparent 100%)`, borderLeft: isEven ? "1px solid rgba(255,255,255,0.05)" : "none", borderRight: !isEven ? "1px solid rgba(255,255,255,0.05)" : "none" }}
                    >
                      {/* Technologies */}
                      <div>
                        <h3 className="text-white font-semibold text-xs tracking-wider uppercase mb-4">
                          {service.techLabel ?? "Technologies"}
                        </h3>
                        <div className="flex flex-wrap gap-2">
                          {service.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2.5 py-1 rounded-lg text-xs font-medium border border-white/8 text-gray-300"
                              style={{ background: "rgba(255,255,255,0.04)" }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Process */}
                      <div>
                        <h3 className="text-white font-semibold text-xs tracking-wider uppercase mb-4">
                          Our Process
                        </h3>
                        <div className="space-y-2">
                          {service.process.map((step, si) => (
                            <div key={step} className="flex items-center gap-3">
                              <div
                                className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                                style={{ background: service.iconBg, color: service.iconColor }}
                              >
                                {si + 1}
                              </div>
                              <span className="text-gray-400 text-xs">{step}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process overview */}
      <section className="py-24 bg-black-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            >
              How We Work
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl font-bold text-white mb-4"
            >
              A Process Built for <span className="text-gradient-gold">Excellence</span>
            </motion.h2>
          </div>
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: Layers, step: "01", title: "Discovery", desc: "We deeply understand your business, goals, constraints, and technical requirements through structured workshops." },
              { icon: BarChart3, step: "02", title: "Strategy", desc: "We architect the solution, define the technology stack, and plan the project roadmap with clear milestones." },
              { icon: Code2, step: "03", title: "Development", desc: "Agile sprints, regular demos, and continuous delivery ensure you see progress and can shape the outcome." },
              { icon: Server, step: "04", title: "Launch & Scale", desc: "We deploy, monitor, and optimize your solution — then continue supporting it as your needs evolve." },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <motion.div key={item.step} variants={fadeUp} className="p-6 rounded-2xl bg-black-primary border border-white/5 hover:border-gold/20 transition-all duration-300 group">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-3xl font-bold text-gradient-gold">{item.step}</span>
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "rgba(212,175,55,0.1)" }}>
                      <Icon size={15} className="text-gold" />
                    </div>
                  </div>
                  <h3 className="text-white font-semibold mb-2 group-hover:text-gold transition-colors duration-300">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black-primary">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-white mb-5"
          >
            Not sure which service fits? <span className="text-gradient-gold">Let&apos;s talk.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 mb-8"
          >
            Book a free consultation and our experts will help you identify the right solution for your needs.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-gold to-gold-light text-black-primary font-semibold hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-300 group"
            >
              Schedule Free Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
