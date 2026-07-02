"use client";

import { motion } from "framer-motion";

const techStack = [
  { name: "React", category: "Frontend" },
  { name: "Next.js", category: "Framework" },
  { name: "TypeScript", category: "Language" },
  { name: "Node.js", category: "Backend" },
  { name: "Python", category: "Language" },
  { name: "AWS", category: "Cloud" },
  { name: "Azure", category: "Cloud" },
  { name: "Docker", category: "DevOps" },
  { name: "Kubernetes", category: "DevOps" },
  { name: "PostgreSQL", category: "Database" },
  { name: "MongoDB", category: "Database" },
  { name: "Redis", category: "Cache" },
  { name: "GraphQL", category: "API" },
  { name: "TensorFlow", category: "AI/ML" },
  { name: "OpenAI", category: "AI/ML" },
  { name: "Terraform", category: "IaC" },
  { name: "React Native", category: "Mobile" },
  { name: "Flutter", category: "Mobile" },
  { name: "Figma", category: "Design" },
  { name: "GitHub Actions", category: "CI/CD" },
];

const categoryColors: Record<string, string> = {
  Frontend: "rgba(99, 179, 237, 0.15)",
  Framework: "rgba(212, 175, 55, 0.15)",
  Language: "rgba(159, 122, 234, 0.15)",
  Backend: "rgba(72, 187, 120, 0.15)",
  Cloud: "rgba(237, 137, 54, 0.15)",
  DevOps: "rgba(245, 101, 101, 0.15)",
  Database: "rgba(99, 179, 237, 0.12)",
  Cache: "rgba(212, 175, 55, 0.12)",
  API: "rgba(72, 187, 120, 0.12)",
  "AI/ML": "rgba(212, 175, 55, 0.2)",
  IaC: "rgba(159, 122, 234, 0.12)",
  Mobile: "rgba(237, 137, 54, 0.12)",
  Design: "rgba(245, 101, 101, 0.12)",
  "CI/CD": "rgba(72, 187, 120, 0.1)",
};

const categoryTextColors: Record<string, string> = {
  Frontend: "#63B3ED",
  Framework: "#D4AF37",
  Language: "#9F7AEA",
  Backend: "#48BB78",
  Cloud: "#ED8936",
  DevOps: "#FC8181",
  Database: "#63B3ED",
  Cache: "#D4AF37",
  API: "#48BB78",
  "AI/ML": "#F5D06F",
  IaC: "#9F7AEA",
  Mobile: "#ED8936",
  Design: "#FC8181",
  "CI/CD": "#48BB78",
};

export default function Technologies() {
  return (
    <section className="py-28 bg-black-secondary relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(212,175,55,0.04) 0%, transparent 60%)" }}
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
            Tech Stack
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl sm:text-5xl font-bold text-white mb-5 leading-tight"
          >
            Built With{" "}
            <span className="text-gradient-gold">Industry-Leading</span> Tools
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-gray-400 text-base leading-relaxed"
          >
            We stay at the forefront of technology, selecting the right tools for each project
            to ensure performance, scalability, and long-term maintainability.
          </motion.p>
        </div>

        {/* Tech grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3"
        >
          {techStack.map((tech, i) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.04 }}
              whileHover={{ scale: 1.08, y: -3 }}
              className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-white/5 hover:border-gold/25 transition-all duration-300 cursor-default"
              style={{ background: categoryColors[tech.category] || "rgba(255,255,255,0.03)" }}
            >
              <span
                className="text-xs font-semibold"
                style={{ color: categoryTextColors[tech.category] || "#D4AF37" }}
              >
                {tech.name}
              </span>
              <span className="text-[10px] text-gray-600 border border-white/5 px-1.5 py-0.5 rounded">
                {tech.category}
              </span>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center text-gray-600 text-xs mt-10"
        >
          And many more — we adopt the best tools for each unique project requirement.
        </motion.p>
      </div>
    </section>
  );
}
