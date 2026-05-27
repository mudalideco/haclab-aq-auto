"use client";

import { motion } from "framer-motion";

const trustItems = [
  {
    icon: "🔧",
    label: "All Makes & Models",
    sub: "Domestic, import & luxury",
  },
  {
    icon: "📅",
    label: "30+ Years Experience",
    sub: "Trusted since the 1990s",
  },
  {
    icon: "🔬",
    label: "Diagnostic-First Approach",
    sub: "Precision before parts",
  },
  {
    icon: "✅",
    label: "Certified Technicians",
    sub: "Licensed & insured shop",
  },
  {
    icon: "📍",
    label: "Calgary NE Located",
    sub: "4127 Edmonton Trail NE",
  },
];

export default function TrustBar() {
  return (
    <section
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid rgba(6, 182, 212, 0.2)",
        borderBottom: "1px solid rgba(6, 182, 212, 0.2)",
        padding: "2rem 0",
        overflow: "hidden",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "flex",
            gap: "0",
            flexWrap: "wrap",
            justifyContent: "space-between",
          }}
        >
          {trustItems.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 1, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.75rem",
                padding: "0.75rem 1.25rem",
                borderRight: i < trustItems.length - 1 ? "1px solid var(--border)" : "none",
                flex: "1 1 auto",
                minWidth: "160px",
              }}
            >
              <div
                style={{
                  width: "40px",
                  height: "40px",
                  backgroundColor: "rgba(6, 182, 212, 0.1)",
                  borderRadius: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "1.1rem",
                  flexShrink: 0,
                }}
              >
                {item.icon}
              </div>
              <div>
                <div
                  style={{
                    fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                    fontWeight: 600,
                    fontSize: "0.875rem",
                    color: "var(--foreground)",
                  }}
                >
                  {item.label}
                </div>
                <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                  {item.sub}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
