"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const reasons = [
  {
    title: "Diagnostic Before Parts",
    desc: "We find the real problem before we replace anything. No guesswork, no unnecessary repairs.",
    icon: "🔬",
  },
  {
    title: "Transparent Pricing",
    desc: "Full estimate provided before work begins. No surprise charges, no hidden fees.",
    icon: "💰",
  },
  {
    title: "All Makes & Models",
    desc: "From Honda Civics to Ford F-150s to BMW 3 Series — we have the tools and training for every vehicle.",
    icon: "🚗",
  },
  {
    title: "Genuine Parts",
    desc: "We use quality OEM or equivalent parts that meet or exceed manufacturer specifications.",
    icon: "⚙️",
  },
  {
    title: "Calgary NE Convenience",
    desc: "Centrally located on Edmonton Trail NE — easy access for northeast Calgary residents.",
    icon: "📍",
  },
  {
    title: "Experienced Team",
    desc: "Over three decades serving Calgary drivers. We&apos;ve seen every problem, solved every issue.",
    icon: "🏆",
  },
];

export default function WhyUs() {
  return (
    <section
      id="why-us"
      style={{
        padding: "6rem 0",
        backgroundColor: "var(--background)",
      }}
    >
      <div className="container">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "4rem",
            alignItems: "center",
          }}
          className="why-us-grid"
        >
          {/* Left: Content */}
          <div>
            <motion.div
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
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
                  Why Calgary Chooses Us
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                  fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "var(--foreground)",
                  marginBottom: "1rem",
                  lineHeight: 1.1,
                }}
              >
                The Mechanic You Can{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Actually Trust
                </span>
              </h2>
              <p
                style={{
                  fontSize: "1rem",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.7,
                  marginBottom: "2rem",
                }}
              >
                Trust is earned through consistent, honest work. At A-Q Auto Mechanic,
                we build long-term relationships with Calgary drivers — not one-time
                transactions.
              </p>
            </motion.div>

            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 1fr",
                gap: "1rem",
              }}
            >
              {reasons.map((reason, i) => (
                <motion.div
                  key={reason.title}
                  initial={{ opacity: 1, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  style={{
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    padding: "1.25rem",
                  }}
                >
                  <div style={{ fontSize: "1.5rem", marginBottom: "0.5rem" }}>
                    {reason.icon}
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                      fontWeight: 600,
                      fontSize: "0.875rem",
                      color: "var(--foreground)",
                      marginBottom: "0.35rem",
                    }}
                  >
                    {reason.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.78rem",
                      color: "var(--muted-foreground)",
                      lineHeight: 1.5,
                    }}
                  >
                    {reason.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Image */}
          <motion.div
            initial={{ opacity: 1, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ position: "relative" }}
          >
            <div
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                border: "1px solid rgba(6, 182, 212, 0.2)",
                aspectRatio: "4/5",
                position: "relative",
              }}
            >
              <Image
                src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1200&q=80"
                alt="Skilled auto mechanic performing precision repair"
                fill
                style={{ objectFit: "cover" }}
              />
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "linear-gradient(to top, rgba(10,15,26,0.5) 0%, transparent 60%)",
                }}
              />
            </div>

            {/* Floating badge */}
            <div
              style={{
                position: "absolute",
                bottom: "-1rem",
                left: "-1rem",
                backgroundColor: "var(--primary)",
                borderRadius: "var(--radius-lg)",
                padding: "1.25rem 1.5rem",
                boxShadow: "0 10px 30px rgba(6, 182, 212, 0.4)",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                  fontWeight: 700,
                  fontSize: "2rem",
                  color: "var(--background)",
                  lineHeight: 1,
                }}
              >
                30+
              </div>
              <div
                style={{
                  fontSize: "0.8rem",
                  color: "rgba(10, 15, 26, 0.8)",
                  fontWeight: 600,
                }}
              >
                Years of Trust
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .why-us-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
