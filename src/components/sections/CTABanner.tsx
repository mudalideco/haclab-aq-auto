"use client";

import { motion } from "framer-motion";

export default function CTABanner() {
  return (
    <section
      id="cta"
      style={{
        padding: "5rem 0",
        background: "linear-gradient(135deg, var(--primary-dark) 0%, var(--primary) 50%, var(--primary-light) 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid pattern */}
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 40px), repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, transparent 1px, transparent 40px)",
          pointerEvents: "none",
        }}
      />

      <div className="container" style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div
            style={{
              display: "inline-block",
              backgroundColor: "rgba(10, 15, 26, 0.2)",
              border: "1px solid rgba(255, 255, 255, 0.3)",
              borderRadius: "2rem",
              padding: "0.35rem 1rem",
              marginBottom: "1.5rem",
            }}
          >
            <span
              style={{
                fontSize: "0.75rem",
                fontWeight: 600,
                color: "var(--background)",
                letterSpacing: "0.1em",
                textTransform: "uppercase",
              }}
            >
              Calgary&apos;s Diagnostic Specialists
            </span>
          </div>

          <h2
            style={{
              fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
              fontSize: "clamp(2rem, 5vw, 3.5rem)",
              fontWeight: 800,
              letterSpacing: "-0.04em",
              color: "var(--background)",
              marginBottom: "1rem",
              lineHeight: 1.05,
            }}
          >
            Stop Driving a Problem.
            <br />
            Start Driving a Solution.
          </h2>

          <p
            style={{
              fontSize: "1.1rem",
              color: "rgba(10, 15, 26, 0.75)",
              marginBottom: "2.5rem",
              maxWidth: "560px",
              margin: "0 auto 2.5rem",
              lineHeight: 1.6,
            }}
          >
            Whether it&apos;s a check engine light, a strange noise, or a repair another shop
            turned down — bring it to A-Q Auto. We&apos;ll find it, fix it, and stand behind the work.
          </p>

          <div
            style={{
              display: "flex",
              gap: "1rem",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <a
              href="tel:+14032642886"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "var(--background)",
                color: "var(--primary)",
                padding: "1rem 2rem",
                borderRadius: "var(--radius)",
                fontSize: "1rem",
                fontWeight: 700,
                textDecoration: "none",
                fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
              }}
            >
              📞 Call Now: (403) 264-2886
            </a>
            <a
              href="https://wa.me/14036292070"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "0.5rem",
                backgroundColor: "transparent",
                color: "var(--background)",
                padding: "1rem 2rem",
                borderRadius: "var(--radius)",
                fontSize: "1rem",
                fontWeight: 700,
                textDecoration: "none",
                fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                border: "2px solid rgba(255,255,255,0.6)",
              }}
            >
              💬 WhatsApp Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
