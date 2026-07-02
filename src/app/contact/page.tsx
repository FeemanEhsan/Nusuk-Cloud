"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Phone, MapPin, Clock, CheckCircle2, ArrowRight } from "lucide-react";

function LinkedinIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
      <rect x="2" y="9" width="4" height="12"/>
      <circle cx="4" cy="4" r="2"/>
    </svg>
  );
}

function InstagramIcon({ size = 17 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}
import { submitContactForm } from "@/app/actions";

const contactInfo = [
  {
    icon: Mail,
    title: "Email Us",
    value: "info@nusukcloud.com",
    sub: "We reply within 24 hours",
    href: "mailto:info@nusukcloud.com",
    color: "#D4AF37",
  },
  {
    icon: Phone,
    title: "Call Us",
    value: "0321 7854838",
    sub: "Mon–Sat, 12 PM – 9 PM PKT",
    href: "tel:+923217854838",
    color: "#48BB78",
  },
  {
    icon: MapPin,
    title: "Visit Us",
    value: "K2 Block, Wapda Town Phase 1",
    sub: "Lahore, Pakistan",
    href: "#map",
    color: "#63B3ED",
  },
  {
    icon: Clock,
    title: "Business Hours",
    value: "Mon – Sat: 12 PM – 9 PM",
    sub: "Sunday by appointment",
    href: null,
    color: "#9F7AEA",
  },
];

const services = [
  "Custom Software Development",
  "Web Development",
  "Mobile App Development",
  "Cloud Solutions",
  "AI & Automation",
  "IT Consulting",
  "Enterprise Solutions",
  "Digital Transformation",
  "Other",
];

type FormState = {
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  details: string;
};

const emptyForm: FormState = {
  name: "",
  company: "",
  email: "",
  phone: "",
  service: "",
  details: "",
};

export default function ContactPage() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.details) {
      setErrorMsg("Please fill in Name, Email, and Project Details.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    const result = await submitContactForm(formData);

    if (result.success) {
      setStatus("success");
      setForm(emptyForm);
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black-primary">
      {/* Hero */}
      <section className="pt-36 pb-20 relative overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 60%)" }} />
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Get in Touch
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Let&apos;s Start a <span className="text-gradient-gold">Conversation</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            Whether you have a project in mind, a question about our services, or just want to explore
            the possibilities — our team is ready to help.
          </motion.p>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16 bg-black-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {contactInfo.map((info, i) => {
              const Icon = info.icon;
              const inner = (
                <motion.div
                  key={info.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-black-primary border border-white/5 hover:border-gold/20 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300" style={{ background: `${info.color}18` }}>
                    <Icon size={20} style={{ color: info.color }} />
                  </div>
                  <p className="text-gold text-xs font-medium tracking-wide uppercase mb-2">{info.title}</p>
                  <p className="text-white font-semibold text-sm mb-1">{info.value}</p>
                  <p className="text-gray-500 text-xs">{info.sub}</p>
                </motion.div>
              );
              return info.href ? (
                <a key={info.title} href={info.href}>{inner}</a>
              ) : (
                <div key={info.title}>{inner}</div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Form + Map */}
      <section className="py-20 bg-black-primary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
                <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-3">Send a Message</p>
                <h2 className="text-3xl font-bold text-white mb-8">Tell Us About Your Project</h2>

                <AnimatePresence mode="wait">
                  {status === "success" ? (
                    <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-12 rounded-2xl text-center" style={{ background: "rgba(72,187,120,0.06)", border: "1px solid rgba(72,187,120,0.2)" }}>
                      <CheckCircle2 size={48} className="text-emerald-400 mx-auto mb-5" />
                      <h3 className="text-xl font-bold text-white mb-3">Message Sent!</h3>
                      <p className="text-gray-400 text-sm mb-5">Thank you for reaching out. We&apos;ll get back to you within 24 hours.</p>
                      <button onClick={() => setStatus("idle")} className="px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-gold to-gold-light text-black-primary">
                        Send Another Message
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form key="form" onSubmit={handleSubmit} className="space-y-5">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {[
                          { label: "Your Name *", name: "name", placeholder: "John Doe", type: "text" },
                          { label: "Company Name", name: "company", placeholder: "Acme Corp", type: "text" },
                          { label: "Email Address *", name: "email", placeholder: "john@acme.com", type: "email" },
                          { label: "Phone Number", name: "phone", placeholder: "+1 (555) 000-0000", type: "tel" },
                        ].map((f) => (
                          <div key={f.name}>
                            <label className="block text-gray-300 text-xs font-medium mb-2">{f.label}</label>
                            <input
                              type={f.type}
                              name={f.name}
                              value={form[f.name as keyof FormState]}
                              onChange={handleChange}
                              placeholder={f.placeholder}
                              className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none focus:border-gold/50 transition-colors duration-200"
                              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                            />
                          </div>
                        ))}
                      </div>

                      <div>
                        <label className="block text-gray-300 text-xs font-medium mb-2">Service Needed</label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none focus:border-gold/50 transition-colors duration-200 appearance-none"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                        >
                          <option value="" className="bg-black-secondary">Select a service...</option>
                          {services.map((s) => <option key={s} value={s} className="bg-black-secondary">{s}</option>)}
                        </select>
                      </div>

                      <div>
                        <label className="block text-gray-300 text-xs font-medium mb-2">Project Details *</label>
                        <textarea
                          name="details"
                          value={form.details}
                          onChange={handleChange}
                          placeholder="Tell us about your project, goals, timeline, and any specific requirements..."
                          rows={5}
                          className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none focus:border-gold/50 transition-colors duration-200 resize-none"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                        />
                      </div>

                      {errorMsg && (
                        <div className="p-4 rounded-xl text-red-400 text-sm" style={{ background: "rgba(245,101,101,0.08)", border: "1px solid rgba(245,101,101,0.2)" }}>
                          {errorMsg}
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={status === "loading"}
                        className="w-full py-4 rounded-xl font-semibold text-black-primary transition-all duration-300 disabled:opacity-60 flex items-center justify-center gap-2 group hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]"
                        style={{ background: "linear-gradient(135deg, #D4AF37, #F5D06F)" }}
                      >
                        {status === "loading" ? "Sending..." : (
                          <>Send Message <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform duration-300" /></>
                        )}
                      </button>

                      <p className="text-gray-600 text-xs text-center">
                        By submitting, you agree to our Privacy Policy. We&apos;ll never share your information.
                      </p>
                    </motion.form>
                  )}
                </AnimatePresence>
              </motion.div>
            </div>

            {/* Right side */}
            <div>
              <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="space-y-6">
                {/* Map placeholder */}
                <div id="map" className="rounded-2xl overflow-hidden" style={{ border: "1px solid rgba(255,255,255,0.08)" }}>
                  <div className="h-72 flex items-center justify-center relative" style={{ background: "linear-gradient(135deg, rgba(212,175,55,0.06), rgba(0,0,0,0.5))" }}>
                    {/* Placeholder map with grid pattern */}
                    <div className="absolute inset-0 opacity-20" style={{ backgroundImage: "linear-gradient(rgba(212,175,55,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.1) 1px, transparent 1px)", backgroundSize: "30px 30px" }} />
                    <div className="relative z-10 text-center">
                      <MapPin size={36} className="text-gold mx-auto mb-3" />
                      <p className="text-white font-semibold">K2 Block, Wapda Town Phase 1</p>
                      <p className="text-gray-400 text-sm">Lahore, Pakistan</p>
                      <a
                        href="https://maps.google.com/?q=Wapda+Town+Phase+1+Lahore"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mt-3 text-gold text-xs font-medium hover:text-gold-light transition-colors"
                      >
                        Open in Maps →
                      </a>
                    </div>
                  </div>
                </div>

                {/* Social Media */}
                <div className="p-7 rounded-2xl" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>
                  <p className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-5">Follow Us</p>
                  <div className="flex gap-4">
                    {[
                      { icon: LinkedinIcon, label: "LinkedIn", href: "https://linkedin.com/company/nusukcloud", color: "#0A66C2" },
                      { icon: InstagramIcon, label: "Instagram", href: "https://instagram.com/nusukcloud", color: "#E4405F" },
                    ].map((social) => {
                      const Icon = social.icon;
                      return (
                        <a
                          key={social.label}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center gap-3 p-4 rounded-xl border border-white/5 hover:border-gold/20 transition-all duration-300 group hover:-translate-y-0.5"
                          style={{ background: "rgba(255,255,255,0.02)" }}
                        >
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0" style={{ background: `${social.color}18`, color: social.color }}>
                            <Icon size={17} />
                          </div>
                          <span className="text-gray-300 group-hover:text-white text-sm font-medium transition-colors duration-200">{social.label}</span>
                        </a>
                      );
                    })}
                  </div>
                </div>

                {/* Quick note */}
                <div className="p-6 rounded-2xl" style={{ background: "rgba(212,175,55,0.04)", border: "1px solid rgba(212,175,55,0.12)" }}>
                  <h3 className="text-white font-semibold mb-3 flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-gold" />
                    What Happens Next?
                  </h3>
                  <ol className="space-y-2.5">
                    {[
                      "We review your submission within 24 hours",
                      "A senior consultant reaches out to schedule a discovery call",
                      "We provide a tailored proposal within 3 business days",
                    ].map((step, i) => (
                      <li key={step} className="flex items-start gap-3 text-gray-400 text-xs">
                        <span className="w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0" style={{ background: "rgba(212,175,55,0.15)", color: "#D4AF37" }}>
                          {i + 1}
                        </span>
                        {step}
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
