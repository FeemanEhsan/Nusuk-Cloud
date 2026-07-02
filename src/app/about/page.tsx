"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Lightbulb, Shield, Award, HeartHandshake, Target, Globe, ArrowRight, CheckCircle2 } from "lucide-react";

const values = [
  { icon: Lightbulb, title: "Innovation", desc: "We embrace emerging technologies and creative thinking to deliver solutions that push boundaries and create real competitive advantage.", color: "#D4AF37" },
  { icon: Shield, title: "Integrity", desc: "We operate with radical transparency, honest communication, and unwavering ethical standards in every engagement.", color: "#63B3ED" },
  { icon: Award, title: "Excellence", desc: "We hold ourselves to the highest standards — every line of code, every design decision, every client interaction.", color: "#48BB78" },
  { icon: Target, title: "Reliability", desc: "We deliver on our commitments. On time, on budget, with the quality you expect. Your trust is our most valuable asset.", color: "#9F7AEA" },
  { icon: Globe, title: "Global Standards", desc: "We build with international best practices, security standards, and scalability baked in from day one.", color: "#ED8936" },
  { icon: HeartHandshake, title: "Client Success", desc: "Your success is our success. We measure ourselves by the outcomes we create for you, not just the software we ship.", color: "#FC8181" },
];

const team = [
  { name: "Besam Ahsan", title: "CEO", initials: "BA", color: "from-gold to-gold-light" },
  { name: "Sohaib Romi", title: "Co-Founder", initials: "SR", color: "from-blue-500 to-cyan-500" },
  { name: "Abdur Rauf", title: "Co-Founder", initials: "AR", color: "from-purple-500 to-pink-500" },
  { name: "Malaika Yaqoob", title: "Manager", initials: "MY", color: "from-emerald-500 to-teal-500" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-black-primary">
      {/* Hero */}
      <section className="pt-36 pb-24 relative overflow-hidden bg-grid-pattern">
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
            Our Story
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6"
          >
            Driven by Innovation,{" "}
            <span className="text-gradient-gold">Defined by Excellence</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto"
          >
            Nusuk Cloud was founded on a simple belief: that exceptional technology, built with integrity
            and purpose, can transform any business.
          </motion.p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-black-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Who We Are</p>
              <h2 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
                A Forward-Thinking <span className="text-gradient-gold">Technology Partner</span>
              </h2>
              <div className="space-y-4 text-gray-400 leading-relaxed">
                <p>
                  Nusuk Cloud was born from a deep conviction that businesses deserve technology partners
                  who care as much about outcomes as they do about code quality. We&apos;re a team of
                  engineers, architects, designers, and strategists who love solving hard problems.
                </p>
                <p>
                  Since our founding, we&apos;ve helped startups launch world-class products, guided
                  enterprises through complex digital transformations, and partnered with growing
                  businesses to build the infrastructure they need to scale.
                </p>
                <p>
                  Our team brings together decades of experience across industries including fintech,
                  healthcare, logistics, e-commerce, and SaaS — giving us the depth to tackle your
                  unique challenges with proven patterns and fresh thinking.
                </p>
              </div>
            </motion.div>

            {/* Story visual */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="rounded-3xl p-10 relative overflow-hidden"
                style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.08) 0%, rgba(212,175,55,0.02) 100%)", border: "1px solid rgba(212,175,55,0.15)" }}>
                <div className="grid grid-cols-2 gap-5">
                  {[
                    { value: "2016", label: "Founded" },
                    { value: "200+", label: "Projects Delivered" },
                    { value: "50+", label: "Enterprise Clients" },
                    { value: "15+", label: "Countries" },
                    { value: "40+", label: "Team Members" },
                    { value: "99%", label: "Satisfaction Rate" },
                  ].map((stat) => (
                    <div
                      key={stat.label}
                      className="p-5 rounded-2xl text-center"
                      style={{ background: "rgba(0,0,0,0.3)", border: "1px solid rgba(255,255,255,0.05)" }}
                    >
                      <div className="text-3xl font-bold text-gradient-gold mb-1">{stat.value}</div>
                      <div className="text-gray-500 text-xs">{stat.label}</div>
                    </div>
                  ))}
                </div>

                {/* Decorative element */}
                <div
                  className="absolute -bottom-10 -right-10 w-40 h-40 rounded-full pointer-events-none"
                  style={{ background: "radial-gradient(circle, rgba(212,175,55,0.12) 0%, transparent 70%)" }}
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-24 bg-black-primary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                label: "Our Mission",
                title: "Helping Businesses Transform Through Technology",
                desc: "We partner with ambitious organizations to design, build, and operate technology solutions that create measurable business outcomes. We're not just contractors — we're strategic partners invested in your long-term success.",
                points: ["Outcome-driven development", "Strategic technology advisory", "Long-term partnership mindset"],
                gradient: "from-gold/10 to-gold-dark/5",
                border: "rgba(212,175,55,0.2)",
              },
              {
                label: "Our Vision",
                title: "Becoming a Trusted Global Technology Partner",
                desc: "We aspire to be the first call any business makes when they face a technology challenge — known globally for our technical excellence, business acumen, integrity, and the transformational impact we create.",
                points: ["Global technology leadership", "Category-defining innovation", "Partner of choice for forward-thinking companies"],
                gradient: "from-blue-500/10 to-blue-600/5",
                border: "rgba(99,179,237,0.2)",
              },
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className="p-10 rounded-3xl"
                style={{ background: `linear-gradient(135deg, ${item.gradient})`, border: `1px solid ${item.border}` }}
              >
                <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">{item.label}</p>
                <h3 className="text-2xl font-bold text-white mb-4 leading-snug">{item.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed mb-6">{item.desc}</p>
                <ul className="space-y-2.5">
                  {item.points.map((pt) => (
                    <li key={pt} className="flex items-center gap-3 text-gray-300 text-sm">
                      <CheckCircle2 size={15} className="text-gold flex-shrink-0" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-black-secondary relative overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ background: "radial-gradient(ellipse at 50% 50%, rgba(212,175,55,0.04) 0%, transparent 70%)" }}
        />
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            >
              What We Stand For
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-bold text-white mb-4"
            >
              Our Core <span className="text-gradient-gold">Values</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                  className="p-7 rounded-2xl bg-black-primary border border-white/5 hover:border-gold/20 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300"
                    style={{ background: `${v.color}18` }}
                  >
                    <Icon size={22} style={{ color: v.color }} />
                  </div>
                  <h3 className="text-white font-bold text-lg mb-3 group-hover:text-gold transition-colors duration-300">
                    {v.title}
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-24 bg-black-primary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-14">
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4"
            >
              The Team
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl sm:text-5xl font-bold text-white mb-4"
            >
              Leadership That <span className="text-gradient-gold">Delivers</span>
            </motion.h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="p-7 rounded-2xl bg-black-secondary border border-white/5 hover:border-gold/20 transition-all duration-300 text-center group hover:-translate-y-1"
              >
                <div
                  className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${member.color} flex items-center justify-center text-white text-xl font-bold mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  {member.initials}
                </div>
                <h3 className="text-white font-semibold mb-1">{member.name}</h3>
                <p className="text-gray-500 text-xs">{member.title}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black-secondary">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl sm:text-4xl font-bold text-white mb-5"
          >
            Ready to Work With Us?
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-gray-400 mb-8"
          >
            Let&apos;s start a conversation about how Nusuk Cloud can accelerate your technology journey.
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl bg-gradient-to-r from-gold to-gold-light text-black-primary font-semibold hover:shadow-[0_0_40px_rgba(212,175,55,0.5)] transition-all duration-300 group"
            >
              Get in Touch <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" />
            </Link>
            <Link
              href="/careers"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl glass border border-white/10 text-white hover:border-gold/30 hover:text-gold transition-all duration-300"
            >
              Join Our Team
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
