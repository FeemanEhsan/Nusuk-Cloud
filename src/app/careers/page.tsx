"use client";

import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useDropzone } from "react-dropzone";
import {
  Briefcase, MapPin, Clock, Upload, CheckCircle2, X,
  Rocket, GraduationCap, Heart, Code2, Globe, Smartphone, Brain, Cpu,
  Compass, Plane, Headset,
} from "lucide-react";
import { submitCareerForm } from "@/app/actions";

const positions = [
  { title: "Full Stack Developer", dept: "Engineering", type: "Full-time", location: "Remote", icon: Code2, color: "#63B3ED" },
  { title: "Mobile App Developer", dept: "Engineering", type: "Full-time", location: "Remote", icon: Smartphone, color: "#ED8936" },
  { title: "AI/ML Engineer", dept: "AI", type: "Full-time", location: "Remote", icon: Cpu, color: "#D4AF37" },
  { title: "Travel Consultant", dept: "Travel", type: "Full-time", location: "Lahore, Onsite", icon: Compass, color: "#2DD4BF" },
  { title: "Flights & Hotels Booking Executive", dept: "Travel", type: "Full-time", location: "Lahore, Onsite", icon: Plane, color: "#38BDF8" },
  { title: "Call Center Agent", dept: "Call Center", type: "Full-time", location: "Lahore, Onsite", icon: Headset, color: "#FB7185" },
];

const benefits = [
  { icon: Globe, title: "Remote-Friendly Culture", desc: "Work from anywhere — we operate as a fully distributed team with async-first communication." },
  { icon: Rocket, title: "Career Growth", desc: "Clear promotion paths, mentorship from senior engineers, and leadership opportunities at every level." },
  { icon: GraduationCap, title: "Learning & Development", desc: "Annual $2,000 learning budget, conference allowances, and access to premium courses." },
  { icon: Code2, title: "Challenging Projects", desc: "Work on diverse, complex technology problems across industries — no two projects are the same." },
  { icon: Heart, title: "Collaborative Team", desc: "A supportive, inclusive environment where your ideas are heard and your contributions valued." },
  { icon: Brain, title: "Competitive Packages", desc: "Market-rate compensation, equity options, health benefits, and generous PTO policies." },
];

const positionOptions = positions.map((p) => p.title);

type FormState = {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  position: string;
  experience: string;
  portfolio: string;
  whyJoin: string;
};

const emptyForm: FormState = {
  fullName: "",
  email: "",
  phone: "",
  location: "",
  position: "",
  experience: "",
  portfolio: "",
  whyJoin: "",
};

export default function CareersPage() {
  const [form, setForm] = useState<FormState>(emptyForm);
  const [file, setFile] = useState<File | null>(null);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles[0]) setFile(acceptedFiles[0]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "application/pdf": [".pdf"], "application/msword": [".doc"], "application/vnd.openxmlformats-officedocument.wordprocessingml.document": [".docx"] },
    maxSize: 10 * 1024 * 1024,
    maxFiles: 1,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.position) {
      setErrorMsg("Please fill in all required fields.");
      return;
    }
    setStatus("loading");
    setErrorMsg("");

    const formData = new FormData();
    Object.entries(form).forEach(([k, v]) => formData.append(k, v));
    if (file) formData.append("cv", file);

    const result = await submitCareerForm(formData);
    if (result.success) {
      setStatus("success");
      setForm(emptyForm);
      setFile(null);
    } else {
      setStatus("error");
      setErrorMsg(result.error || "Something went wrong. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-black-primary">
      {/* Hero */}
      <section className="pt-36 pb-24 relative overflow-hidden bg-grid-pattern">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 50% 0%, rgba(212,175,55,0.08) 0%, transparent 60%)" }} />
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">
            Join Our Team
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.1 }} className="text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
            Build the Future <span className="text-gradient-gold">With Us</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto">
            Join Nusuk Cloud and work on innovative software, cloud, AI, and digital transformation projects
            alongside a talented team of technology professionals.
          </motion.p>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20 bg-black-secondary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Why Join Us</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-bold text-white">
              More Than Just a <span className="text-gradient-gold">Job</span>
            </motion.h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((b, i) => {
              const Icon = b.icon;
              return (
                <motion.div key={b.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="p-6 rounded-2xl bg-black-primary border border-white/5 hover:border-gold/20 transition-all duration-300 group hover:-translate-y-1">
                  <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300" style={{ background: "rgba(212,175,55,0.1)" }}>
                    <Icon size={20} className="text-gold" />
                  </div>
                  <h3 className="text-white font-semibold mb-2 group-hover:text-gold transition-colors duration-300">{b.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{b.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-20 bg-black-primary">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Open Roles</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-bold text-white">
              Current <span className="text-gradient-gold">Opportunities</span>
            </motion.h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {positions.map((pos, i) => {
              const Icon = pos.icon;
              return (
                <motion.div key={pos.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                  className="p-6 rounded-2xl bg-black-secondary border border-white/5 hover:border-gold/25 transition-all duration-300 group hover:-translate-y-1 cursor-pointer"
                  onClick={() => {
                    const el = document.getElementById("apply-form");
                    if (el) { el.scrollIntoView({ behavior: "smooth" }); setForm((prev) => ({ ...prev, position: pos.title })); }
                  }}>
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: `${pos.color}18` }}>
                      <Icon size={18} style={{ color: pos.color }} />
                    </div>
                    <span className="text-xs px-2.5 py-1 rounded-full font-medium" style={{ background: `${pos.color}18`, color: pos.color }}>{pos.dept}</span>
                  </div>
                  <h3 className="text-white font-semibold mb-3 group-hover:text-gold transition-colors duration-300">{pos.title}</h3>
                  <div className="flex items-center gap-4 text-gray-500 text-xs">
                    <span className="flex items-center gap-1.5"><Clock size={11} />{pos.type}</span>
                    <span className="flex items-center gap-1.5"><MapPin size={11} />{pos.location}</span>
                  </div>
                  <div className="mt-4 text-gold/60 group-hover:text-gold text-xs font-medium transition-colors duration-300">
                    Apply for this role →
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Application Form */}
      <section id="apply-form" className="py-20 bg-black-secondary">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center mb-12">
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-gold text-xs font-semibold tracking-[0.2em] uppercase mb-4">Apply Now</motion.p>
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-4xl font-bold text-white mb-3">
              Submit Your <span className="text-gradient-gold">Application</span>
            </motion.h2>
            <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="text-gray-400 text-sm">
              Fill in the form below and we&apos;ll get back to you within 2 business days.
            </motion.p>
          </div>

          <AnimatePresence mode="wait">
            {status === "success" ? (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="p-14 rounded-3xl text-center" style={{ background: "rgba(72,187,120,0.06)", border: "1px solid rgba(72,187,120,0.2)" }}>
                <CheckCircle2 size={56} className="text-emerald-400 mx-auto mb-6" />
                <h3 className="text-2xl font-bold text-white mb-3">Application Received!</h3>
                <p className="text-gray-400 mb-6">Thank you for your interest in Nusuk Cloud. Our team will review your application and reach out within 2 business days.</p>
                <button onClick={() => setStatus("idle")} className="px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-gold to-gold-light text-black-primary">
                  Submit Another Application
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} onSubmit={handleSubmit}
                className="rounded-3xl p-8 sm:p-10 space-y-6" style={{ background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.06)" }}>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {[
                    { label: "Full Name *", name: "fullName", placeholder: "John Doe", type: "text" },
                    { label: "Email Address *", name: "email", placeholder: "john@example.com", type: "email" },
                    { label: "Phone Number", name: "phone", placeholder: "+1 (555) 000-0000", type: "tel" },
                    { label: "Current Location", name: "location", placeholder: "City, Country", type: "text" },
                  ].map((field) => (
                    <div key={field.name}>
                      <label className="block text-gray-300 text-xs font-medium mb-2">{field.label}</label>
                      <input
                        type={field.type}
                        name={field.name}
                        value={form[field.name as keyof FormState]}
                        onChange={handleChange}
                        placeholder={field.placeholder}
                        className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none focus:border-gold/50 transition-colors duration-200"
                        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                      />
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-gray-300 text-xs font-medium mb-2">Position Interested In *</label>
                    <select
                      name="position"
                      value={form.position}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none focus:border-gold/50 transition-colors duration-200 appearance-none"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      <option value="" className="bg-black-secondary">Select a position...</option>
                      {positionOptions.map((p) => <option key={p} value={p} className="bg-black-secondary">{p}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-gray-300 text-xs font-medium mb-2">Years of Experience</label>
                    <select
                      name="experience"
                      value={form.experience}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-xl text-sm text-white outline-none focus:border-gold/50 transition-colors duration-200 appearance-none"
                      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                    >
                      <option value="" className="bg-black-secondary">Select experience...</option>
                      {["0-1 years", "1-3 years", "3-5 years", "5-8 years", "8+ years"].map((e) => (
                        <option key={e} value={e} className="bg-black-secondary">{e}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-gray-300 text-xs font-medium mb-2">Portfolio / GitHub / LinkedIn URL</label>
                  <input
                    type="url"
                    name="portfolio"
                    value={form.portfolio}
                    onChange={handleChange}
                    placeholder="https://your-portfolio.com"
                    className="w-full px-4 py-3 rounded-xl text-sm text-white placeholder-gray-600 outline-none focus:border-gold/50 transition-colors duration-200"
                    style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)" }}
                  />
                </div>

                {/* CV Upload */}
                <div>
                  <label className="block text-gray-300 text-xs font-medium mb-2">Upload CV / Resume</label>
                  <div
                    {...getRootProps()}
                    className="relative rounded-xl p-8 text-center cursor-pointer transition-all duration-300"
                    style={{
                      background: isDragActive ? "rgba(212,175,55,0.08)" : "rgba(255,255,255,0.02)",
                      border: `2px dashed ${isDragActive ? "rgba(212,175,55,0.5)" : "rgba(255,255,255,0.1)"}`,
                    }}
                  >
                    <input {...getInputProps()} />
                    {file ? (
                      <div className="flex items-center justify-center gap-3">
                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "rgba(212,175,55,0.1)" }}>
                          <Briefcase size={18} className="text-gold" />
                        </div>
                        <div className="text-left">
                          <p className="text-white text-sm font-medium">{file.name}</p>
                          <p className="text-gray-500 text-xs">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
                        </div>
                        <button type="button" onClick={(e) => { e.stopPropagation(); setFile(null); }} className="ml-auto p-1.5 rounded-lg text-gray-500 hover:text-white hover:bg-white/5 transition-colors">
                          <X size={14} />
                        </button>
                      </div>
                    ) : (
                      <div>
                        <Upload size={28} className="text-gray-500 mx-auto mb-3" />
                        <p className="text-gray-400 text-sm mb-1">{isDragActive ? "Drop your file here" : "Drag & drop your CV here, or click to browse"}</p>
                        <p className="text-gray-600 text-xs">PDF, DOC, or DOCX — max 10 MB</p>
                      </div>
                    )}
                  </div>
                </div>

                {/* Why Join */}
                <div>
                  <label className="block text-gray-300 text-xs font-medium mb-2">Why do you want to join Nusuk Cloud?</label>
                  <textarea
                    name="whyJoin"
                    value={form.whyJoin}
                    onChange={handleChange}
                    placeholder="Tell us what excites you about Nusuk Cloud and what you hope to bring to the team..."
                    rows={4}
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
                  className="w-full py-4 rounded-xl font-semibold text-black-primary transition-all duration-300 disabled:opacity-60 disabled:cursor-not-allowed hover:shadow-[0_0_40px_rgba(212,175,55,0.4)]"
                  style={{ background: "linear-gradient(135deg, #D4AF37, #F5D06F)" }}
                >
                  {status === "loading" ? "Submitting Application..." : "Submit Application"}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
