"use client";

import { motion } from "framer-motion";

const hours = [
  { day: "Monday", time: "8:00 AM – 5:30 PM", open: true },
  { day: "Tuesday", time: "8:00 AM – 5:30 PM", open: true },
  { day: "Wednesday", time: "8:00 AM – 5:30 PM", open: true },
  { day: "Thursday", time: "8:00 AM – 5:30 PM", open: true },
  { day: "Friday", time: "8:00 AM – 5:30 PM", open: true },
  { day: "Saturday", time: "9:00 AM – 3:00 PM", open: true },
  { day: "Sunday", time: "Closed", open: false },
];

export default function Location() {
  const today = new Date().toLocaleDateString("en-CA", { weekday: "long" });

  return (
    <section
      id="location"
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
            gap: "3rem",
            alignItems: "start",
          }}
          className="location-grid"
        >
          {/* Left: Info */}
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
                  Find Us
                </span>
              </div>
              <h2
                style={{
                  fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                  fontSize: "clamp(1.75rem, 3.5vw, 2.75rem)",
                  fontWeight: 700,
                  letterSpacing: "-0.03em",
                  color: "var(--foreground)",
                  marginBottom: "0.75rem",
                }}
              >
                Centrally Located in{" "}
                <span
                  style={{
                    background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                  }}
                >
                  Calgary NE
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
                Easy access from Bridgeland, Renfrew, Ramsay, and all of northeast Calgary.
                Walk-ins welcome for most services.
              </p>
            </motion.div>

            {/* Contact cards */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "2rem" }}>
              {[
                {
                  icon: "📍",
                  label: "Address",
                  value: "4127 Edmonton Trail NE",
                  sub: "Calgary, AB T2E 3V5",
                  href: "https://maps.google.com/?q=4127+Edmonton+Trail+NE+Calgary",
                },
                {
                  icon: "📞",
                  label: "Phone",
                  value: "+1 (403) 264-2886",
                  sub: "Call to book or inquire",
                  href: "tel:+14032642886",
                },
                {
                  icon: "💬",
                  label: "WhatsApp",
                  value: "+1 (403) 629-2070",
                  sub: "Message us directly",
                  href: "https://wa.me/14036292070",
                },
              ].map((item) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  initial={{ opacity: 1, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4 }}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "1rem",
                    backgroundColor: "var(--card)",
                    border: "1px solid var(--border)",
                    borderRadius: "var(--radius)",
                    padding: "1rem 1.25rem",
                    textDecoration: "none",
                    transition: "border-color 0.2s",
                  }}
                >
                  <span style={{ fontSize: "1.5rem" }}>{item.icon}</span>
                  <div>
                    <div
                      style={{
                        fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                        fontWeight: 600,
                        fontSize: "0.95rem",
                        color: "var(--foreground)",
                      }}
                    >
                      {item.value}
                    </div>
                    <div style={{ fontSize: "0.78rem", color: "var(--muted-foreground)" }}>
                      {item.sub}
                    </div>
                  </div>
                  <svg
                    style={{ marginLeft: "auto", color: "var(--primary)" }}
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right: Hours */}
          <motion.div
            initial={{ opacity: 1, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div
              style={{
                backgroundColor: "var(--card)",
                border: "1px solid rgba(6, 182, 212, 0.2)",
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
              }}
            >
              {/* Hours header */}
              <div
                style={{
                  padding: "1.25rem 1.5rem",
                  background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.75rem",
                }}
              >
                <span style={{ fontSize: "1.25rem" }}>🕐</span>
                <span
                  style={{
                    fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                    fontWeight: 700,
                    fontSize: "1rem",
                    color: "var(--background)",
                  }}
                >
                  Hours of Operation
                </span>
              </div>

              {/* Hours list */}
              <div style={{ padding: "0.5rem 0" }}>
                {hours.map((h) => {
                  const isToday = h.day === today;
                  return (
                    <div
                      key={h.day}
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        padding: "0.75rem 1.5rem",
                        backgroundColor: isToday ? "rgba(6, 182, 212, 0.08)" : "transparent",
                        borderLeft: isToday ? "3px solid var(--primary)" : "3px solid transparent",
                      }}
                    >
                      <span
                        style={{
                          fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                          fontWeight: isToday ? 700 : 400,
                          fontSize: "0.9rem",
                          color: isToday ? "var(--primary)" : "var(--foreground)",
                        }}
                      >
                        {h.day}
                        {isToday && (
                          <span
                            style={{
                              marginLeft: "0.5rem",
                              fontSize: "0.65rem",
                              backgroundColor: "var(--primary)",
                              color: "var(--background)",
                              borderRadius: "0.25rem",
                              padding: "0.1rem 0.4rem",
                              fontWeight: 700,
                              letterSpacing: "0.05em",
                            }}
                          >
                            TODAY
                          </span>
                        )}
                      </span>
                      <span
                        style={{
                          fontSize: "0.875rem",
                          color: h.open ? "var(--muted-foreground)" : "var(--destructive, #ef4444)",
                          fontWeight: h.open ? 400 : 500,
                        }}
                      >
                        {h.time}
                      </span>
                    </div>
                  );
                })}
              </div>

              {/* Emergency note */}
              <div
                style={{
                  margin: "0 1.5rem 1.5rem",
                  padding: "0.875rem 1rem",
                  backgroundColor: "rgba(6, 182, 212, 0.06)",
                  border: "1px solid rgba(6, 182, 212, 0.2)",
                  borderRadius: "var(--radius)",
                  fontSize: "0.8rem",
                  color: "var(--muted-foreground)",
                  lineHeight: 1.5,
                }}
              >
                <strong style={{ color: "var(--primary)" }}>Walk-ins welcome.</strong> For same-day
                service on busy days, calling ahead is recommended.
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .location-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  );
}
