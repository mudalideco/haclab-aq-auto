"use client";

import { motion } from "framer-motion";

const services = [
  {
    icon: "❄️",
    title: "Air Conditioning",
    desc: "Full AC system service — recharge, leak detection, compressor repair, and climate control diagnostics.",
  },
  {
    icon: "🌡️",
    title: "Radiator Repair",
    desc: "Radiator flush, repair, and replacement. Keep your engine running cool in Calgary's harsh seasons.",
  },
  {
    icon: "🔵",
    title: "Cooling System",
    desc: "Thermostat, water pump, hoses, and complete cooling system overhaul for all vehicles.",
  },
  {
    icon: "⚙️",
    title: "Brake Service",
    desc: "Brake pad replacement, rotor resurfacing, caliper service, and brake fluid flush.",
  },
  {
    icon: "🎯",
    title: "Wheel Alignment",
    desc: "Precision computerized alignment to extend tire life and improve handling and safety.",
  },
  {
    icon: "💉",
    title: "Fuel Injection",
    desc: "Fuel injector cleaning, testing, and replacement. Restore full engine performance and economy.",
  },
  {
    icon: "🔩",
    title: "Muffler & Exhaust",
    desc: "Full exhaust system repair — muffler, catalytic converter, pipes, and manifolds.",
  },
  {
    icon: "🌿",
    title: "Emissions Repair",
    desc: "Diagnose and repair emissions failures. Pass your AirCare test with our certified service.",
  },
  {
    icon: "🛢️",
    title: "Oil Change",
    desc: "Conventional and synthetic oil changes with multi-point inspection included.",
  },
  {
    icon: "🔗",
    title: "Suspension",
    desc: "Shocks, struts, control arms, and full suspension repair for a smooth, safe ride.",
  },
  {
    icon: "🔬",
    title: "Engine Diagnostics",
    desc: "Advanced OBD-II diagnostics to identify the root cause — not just the symptoms.",
  },
];

export default function Services() {
  return (
    <section
      id="services"
      style={{
        padding: "6rem 0",
        backgroundColor: "var(--background)",
      }}
    >
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 1, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          style={{ textAlign: "center", marginBottom: "3.5rem" }}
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
              Complete Auto Services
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
            }}
          >
            Every Repair. Every Make.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Every Time.
            </span>
          </h2>
          <p
            style={{
              fontSize: "1.05rem",
              color: "var(--muted-foreground)",
              maxWidth: "560px",
              margin: "0 auto",
            }}
          >
            One shop. Eleven service categories. No referrals needed — we handle it all
            under one roof in Calgary NE.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.25rem",
          }}
        >
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 1, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: Math.min(i * 0.07, 0.5) }}
              className="card-hover"
              style={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "1.5rem",
                cursor: "default",
              }}
              whileHover={{ borderColor: "rgba(6, 182, 212, 0.4)" }}
            >
              <div style={{ display: "flex", alignItems: "flex-start", gap: "1rem" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    backgroundColor: "rgba(6, 182, 212, 0.1)",
                    borderRadius: "8px",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "1.25rem",
                    flexShrink: 0,
                  }}
                >
                  {service.icon}
                </div>
                <div>
                  <h3
                    style={{
                      fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                      fontWeight: 600,
                      fontSize: "1rem",
                      color: "var(--foreground)",
                      marginBottom: "0.4rem",
                    }}
                  >
                    {service.title}
                  </h3>
                  <p
                    style={{
                      fontSize: "0.85rem",
                      color: "var(--muted-foreground)",
                      lineHeight: 1.6,
                    }}
                  >
                    {service.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 1, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          style={{ textAlign: "center", marginTop: "3rem" }}
        >
          <a
            href="tel:+14032642886"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              backgroundColor: "var(--primary)",
              color: "var(--background)",
              padding: "0.875rem 2rem",
              borderRadius: "var(--radius)",
              fontSize: "1rem",
              fontWeight: 700,
              textDecoration: "none",
              fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
            }}
          >
            Book a Service Today
          </a>
        </motion.div>
      </div>
    </section>
  );
}
