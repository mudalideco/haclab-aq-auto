import Link from "next/link";

const services = [
  "Air Conditioning",
  "Radiator Repair",
  "Brake Service",
  "Wheel Alignment",
  "Fuel Injection",
  "Muffler & Exhaust",
  "Oil Change",
  "Emissions Repair",
  "Suspension",
  "Head Gasket",
  "Engine Diagnostics",
];

export default function Footer() {
  return (
    <footer
      style={{
        backgroundColor: "var(--surface)",
        borderTop: "1px solid var(--border)",
        padding: "4rem 0 2rem",
      }}
    >
      <div className="container">
        {/* Top grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gap: "3rem",
            marginBottom: "3rem",
          }}
          className="footer-grid"
        >
          {/* Brand column */}
          <div>
            <div
              style={{
                fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                fontWeight: 800,
                fontSize: "1.25rem",
                color: "var(--foreground)",
                letterSpacing: "-0.02em",
                marginBottom: "0.25rem",
              }}
            >
              A-Q <span style={{ color: "var(--primary)" }}>AUTO</span>
            </div>
            <div
              style={{
                fontSize: "0.75rem",
                color: "var(--primary)",
                fontWeight: 600,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                marginBottom: "1.25rem",
              }}
            >
              Mechanic
            </div>
            <p
              style={{
                fontSize: "0.875rem",
                color: "var(--muted-foreground)",
                lineHeight: 1.7,
                maxWidth: "340px",
                marginBottom: "1.5rem",
              }}
            >
              Specialists in diagnostics and complex automotive repair. Serving Calgary
              drivers from our Edmonton Trail NE shop for over 30 years.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              <a
                href="tel:+14032642886"
                style={{
                  fontSize: "0.875rem",
                  color: "var(--muted-foreground)",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                📞 +1 (403) 264-2886
              </a>
              <a
                href="https://wa.me/14036292070"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  fontSize: "0.875rem",
                  color: "var(--muted-foreground)",
                  textDecoration: "none",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                💬 +1 (403) 629-2070
              </a>
              <span
                style={{
                  fontSize: "0.875rem",
                  color: "var(--muted-foreground)",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                📍 4127 Edmonton Trail NE, Calgary AB
              </span>
            </div>
          </div>

          {/* Services column */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                fontWeight: 700,
                fontSize: "0.875rem",
                color: "var(--foreground)",
                marginBottom: "1.25rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Services
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {services.map((s) => (
                <li key={s}>
                  <Link
                    href="#services"
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--muted-foreground)",
                      textDecoration: "none",
                    }}
                  >
                    {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                fontWeight: 700,
                fontSize: "0.875rem",
                color: "var(--foreground)",
                marginBottom: "1.25rem",
                letterSpacing: "0.05em",
                textTransform: "uppercase",
              }}
            >
              Quick Links
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: "0.5rem" }}>
              {[
                { label: "About", href: "#why-us" },
                { label: "Services", href: "#services" },
                { label: "Specializations", href: "#specializations" },
                { label: "Testimonials", href: "#testimonials" },
                { label: "Location & Hours", href: "#location" },
                { label: "Contact", href: "tel:+14032642886" },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    style={{
                      fontSize: "0.875rem",
                      color: "var(--muted-foreground)",
                      textDecoration: "none",
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          style={{
            borderTop: "1px solid var(--border)",
            paddingTop: "1.5rem",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "0.75rem",
          }}
        >
          <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
            © {new Date().getFullYear()} A-Q Auto Mechanic. All rights reserved.
          </p>
          <p style={{ fontSize: "0.8rem", color: "var(--muted-foreground)" }}>
            Powered by{" "}
            <a
              href="https://haclab.net"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                color: "var(--primary)",
                textDecoration: "none",
                fontWeight: 600,
              }}
            >
              Haclab Co Ltd
            </a>
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .footer-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </footer>
  );
}
