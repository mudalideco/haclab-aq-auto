"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "01",
    title: "Call or Drive In",
    desc: "Phone us at +1 (403) 264-2886 or bring your vehicle to 4127 Edmonton Trail NE. No appointment required for most services.",
    icon: "📞",
  },
  {
    number: "02",
    title: "Full Diagnostic",
    desc: "Our certified technicians run advanced OBD-II and mechanical diagnostics to identify the root cause — before anything is replaced.",
    icon: "🔬",
  },
  {
    number: "03",
    title: "Clear Estimate",
    desc: "We present you with a detailed, transparent estimate. You approve the work — no surprises, no pressure.",
    icon: "📋",
  },
  {
    number: "04",
    title: "Expert Repair",
    desc: "Our experienced mechanics complete the repair using quality parts. We test everything before you drive away.",
    icon: "✅",
  },
];

export default function Process() {
  return (
    <section
      id="process"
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
          style={{ textAlign: "center", marginBottom: "4rem" }}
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
              Our Process
            </span>
          </div>
          <h2
            style={{
              fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
              fontSize: "clamp(2rem, 4vw, 3rem)",
              fontWeight: 700,
              letterSpacing: "-0.03em",
              color: "var(--foreground)",
            }}
          >
            Diagnostic-First.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Always.
            </span>
          </h2>
        </motion.div>

        {/* Steps */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "0",
            position: "relative",
          }}
        >
          {/* Connector line */}
          <div
            style={{
              position: "absolute",
              top: "3rem",
              left: "12.5%",
              right: "12.5%",
              height: "1px",
              background: "linear-gradient(90deg, transparent, var(--primary), transparent)",
              zIndex: 0,
            }}
            className="process-connector"
          />

          {steps.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              style={{
                padding: "2rem 1.5rem",
                textAlign: "center",
                position: "relative",
                zIndex: 1,
              }}
            >
              {/* Step number circle */}
              <div
                style={{
                  width: "60px",
                  height: "60px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 1.25rem",
                  boxShadow: "0 0 20px rgba(6, 182, 212, 0.3)",
                  fontSize: "1.25rem",
                }}
              >
                {step.icon}
              </div>

              <div
                style={{
                  fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                  fontSize: "0.7rem",
                  fontWeight: 700,
                  color: "var(--primary)",
                  letterSpacing: "0.15em",
                  marginBottom: "0.5rem",
                }}
              >
                STEP {step.number}
              </div>

              <h3
                style={{
                  fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                  fontWeight: 700,
                  fontSize: "1.1rem",
                  color: "var(--foreground)",
                  marginBottom: "0.75rem",
                }}
              >
                {step.title}
              </h3>
              <p
                style={{
                  fontSize: "0.875rem",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.6,
                }}
              >
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .process-connector { display: none; }
        }
      `}</style>
    </section>
  );
}
