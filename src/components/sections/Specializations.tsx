"use client";

import { motion } from "framer-motion";

const specializations = [
  {
    badge: "COMPLEX REPAIR",
    title: "Head Gasket Replacement",
    desc: "The repair most shops won't touch. We diagnose and replace blown head gaskets with precision, saving your engine from catastrophic failure.",
    complexity: "High Complexity",
    why: "Most shops refer this out. We handle it in-house.",
    icon: "🔧",
  },
  {
    badge: "PRECISION WORK",
    title: "Fuel Injection Systems",
    desc: "Complete fuel injection diagnostics, cleaning, and replacement. We restore engine performance, fuel economy, and smooth idle for all injection types.",
    complexity: "Technical Expertise",
    why: "Requires specialized equipment and training.",
    icon: "💉",
  },
  {
    badge: "CERTIFIED",
    title: "Emissions & AirCare",
    desc: "Failed your emissions test? We identify the root cause and repair it right. Our certified emissions repair keeps you compliant and running clean.",
    complexity: "Compliance Critical",
    why: "Requires certified diagnostics and repair validation.",
    icon: "🌿",
  },
  {
    badge: "FULL-SYSTEM",
    title: "Cooling System Overhaul",
    desc: "Complete cooling system diagnosis and repair — radiator, water pump, thermostat, heater core, and all hoses. Critical for Alberta winters.",
    complexity: "System-Level",
    why: "Requires full system pressure testing and expertise.",
    icon: "🌡️",
  },
];

export default function Specializations() {
  return (
    <section
      id="specializations"
      style={{
        padding: "6rem 0",
        backgroundColor: "var(--surface)",
      }}
    >
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ marginBottom: "3.5rem" }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(6, 182, 212, 0.1)",
              border: "1px solid rgba(6, 182, 212, 0.3)",
              borderRadius: "2rem",
              padding: "0.35rem 1rem",
              marginBottom: "1rem",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--primary)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Deep Technical Expertise
            </span>
          </div>
          <h2
            style={{
              fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "var(--foreground)",
              marginBottom: "1rem",
              maxWidth: "640px",
            }}
          >
            The Repairs{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Other Shops
            </span>{" "}
            Turn Away
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              color: "var(--muted-foreground)",
              maxWidth: "600px",
            }}
          >
            Some repairs require specialized expertise, equipment, and confidence. That&apos;s
            exactly where A-Q Auto excels — handling the complex jobs that other Calgary
            mechanics decline.
          </p>
        </motion.div>

        {/* Cards Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {specializations.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 1, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                background: "linear-gradient(135deg, var(--surface-2) 0%, var(--card) 100%)",
                border: "1px solid rgba(6, 182, 212, 0.2)",
                borderRadius: "var(--radius-lg)",
                padding: "2rem",
                position: "relative",
                overflow: "hidden",
              }}
            >
              {/* Top accent line */}
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  right: 0,
                  height: "3px",
                  background: "linear-gradient(90deg, var(--primary) 0%, transparent 100%)",
                }}
              />

              <div style={{ fontSize: "2rem", marginBottom: "1rem" }}>{item.icon}</div>

              <div
                style={{
                  display: "inline-block",
                  backgroundColor: "rgba(6, 182, 212, 0.15)",
                  borderRadius: "0.25rem",
                  padding: "0.2rem 0.6rem",
                  marginBottom: "0.75rem",
                }}
              >
                <span
                  style={{
                    fontSize: "0.65rem",
                    fontWeight: 700,
                    color: "var(--primary)",
                    letterSpacing: "0.12em",
                  }}
                >
                  {item.badge}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "var(--foreground)",
                  marginBottom: "0.75rem",
                  lineHeight: 1.3,
                }}
              >
                {item.title}
              </h3>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.7,
                  marginBottom: "1.25rem",
                }}
              >
                {item.desc}
              </p>

              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                  padding: "0.6rem 0.75rem",
                  backgroundColor: "rgba(6, 182, 212, 0.06)",
                  borderRadius: "0.5rem",
                  border: "1px solid rgba(6, 182, 212, 0.15)",
                }}
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="var(--primary)"
                  strokeWidth="2"
                >
                  <path d="M9 12l2 2 4-4" />
                  <circle cx="12" cy="12" r="10" />
                </svg>
                <span style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                  {item.why}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
