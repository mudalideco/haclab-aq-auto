"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    name: "Sandra K.",
    location: "Renfrew, Calgary",
    service: "Head Gasket Replacement",
    quote:
      "Two other shops told me to just buy a new car. A-Q Auto diagnosed the problem, gave me a fair quote, and fixed my head gasket in three days. My car runs like new. These guys are the real deal.",
    rating: 5,
    initials: "SK",
  },
  {
    name: "Marcus D.",
    location: "Bridgeland, Calgary",
    service: "Emissions Repair + Diagnostics",
    quote:
      "Failed my emissions test twice before coming here. They found a faulty O2 sensor and a vacuum leak that other shops had missed completely. Passed first try. Honest, thorough, and priced fairly.",
    rating: 5,
    initials: "MD",
  },
  {
    name: "Priya T.",
    location: "Taradale, Calgary",
    service: "AC Repair + Brake Service",
    quote:
      "Brought my Corolla in for AC and brakes. They showed me exactly what needed doing, what could wait, and what was urgent. No upselling, no pressure. I trust them with both our family vehicles now.",
    rating: 5,
    initials: "PT",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div style={{ display: "flex", gap: "3px" }}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width="16" height="16" viewBox="0 0 24 24" fill="var(--primary)">
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section
      id="testimonials"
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
              What Calgary Drivers Say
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
            Real Results.{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Real People.
            </span>
          </h2>
        </motion.div>

        {/* Cards */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "1.5rem",
          }}
        >
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 1, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              style={{
                backgroundColor: "var(--card)",
                border: "1px solid var(--border)",
                borderRadius: "var(--radius-lg)",
                padding: "2rem",
                display: "flex",
                flexDirection: "column",
                gap: "1.25rem",
              }}
            >
              {/* Quote mark */}
              <div
                style={{
                  fontSize: "3rem",
                  lineHeight: 1,
                  color: "var(--primary)",
                  opacity: 0.4,
                  fontFamily: "Georgia, serif",
                  marginBottom: "-0.5rem",
                }}
              >
                &ldquo;
              </div>

              <p
                style={{
                  fontSize: "0.95rem",
                  color: "var(--foreground)",
                  lineHeight: 1.75,
                  fontStyle: "italic",
                  flex: 1,
                }}
              >
                {t.quote}
              </p>

              {/* Divider */}
              <div
                style={{
                  height: "1px",
                  background: "linear-gradient(90deg, var(--primary), transparent)",
                  opacity: 0.3,
                }}
              />

              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: "1rem" }}>
                <div
                  style={{
                    width: "44px",
                    height: "44px",
                    borderRadius: "50%",
                    background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                    fontWeight: 700,
                    fontSize: "0.875rem",
                    color: "var(--background)",
                    flexShrink: 0,
                  }}
                >
                  {t.initials}
                </div>
                <div style={{ flex: 1 }}>
                  <div
                    style={{
                      fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                      fontWeight: 600,
                      fontSize: "0.9rem",
                      color: "var(--foreground)",
                    }}
                  >
                    {t.name}
                  </div>
                  <div style={{ fontSize: "0.75rem", color: "var(--muted-foreground)" }}>
                    {t.location}
                  </div>
                </div>
                <div>
                  <StarRating count={t.rating} />
                  <div
                    style={{
                      fontSize: "0.7rem",
                      color: "var(--muted-foreground)",
                      marginTop: "2px",
                    }}
                  >
                    {t.service}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Google rating badge */}
        <motion.div
          initial={{ opacity: 1, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          style={{
            textAlign: "center",
            marginTop: "3rem",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "0.75rem",
              backgroundColor: "var(--card)",
              border: "1px solid rgba(6, 182, 212, 0.2)",
              borderRadius: "var(--radius)",
              padding: "0.75rem 1.5rem",
            }}
          >
            <StarRating count={5} />
            <span
              style={{
                fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                fontWeight: 600,
                fontSize: "0.9rem",
                color: "var(--foreground)",
              }}
            >
              4.8 / 5 on Google Reviews
            </span>
            <span style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
              · Calgary NE
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
