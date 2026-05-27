"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

const navLinks = [
  { label: "Services", href: "#services" },
  { label: "Specializations", href: "#specializations" },
  { label: "Why Us", href: "#why-us" },
  { label: "Gallery", href: "#gallery" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Location", href: "#location" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ opacity: 1, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "all 0.3s ease",
        backgroundColor: scrolled ? "rgba(10, 15, 26, 0.95)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(6, 182, 212, 0.15)" : "none",
        padding: scrolled ? "0.75rem 0" : "1.25rem 0",
      }}
    >
      <div
        className="container"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <Link href="#" style={{ textDecoration: "none" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%)",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                fontWeight: 700,
                fontSize: "14px",
                color: "var(--background)",
              }}
            >
              AQ
            </div>
            <div>
              <div
                style={{
                  fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
                  fontWeight: 700,
                  fontSize: "1rem",
                  color: "var(--foreground)",
                  letterSpacing: "-0.02em",
                }}
              >
                A-Q Auto
              </div>
              <div
                style={{
                  fontSize: "0.65rem",
                  color: "var(--primary)",
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                }}
              >
                Mechanic
              </div>
            </div>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "2rem",
          }}
          className="desktop-nav"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              style={{
                color: "var(--muted-foreground)",
                textDecoration: "none",
                fontSize: "0.875rem",
                fontWeight: 500,
                transition: "color 0.2s ease",
                letterSpacing: "0.01em",
              }}
              onMouseEnter={(e) =>
                ((e.target as HTMLElement).style.color = "var(--foreground)")
              }
              onMouseLeave={(e) =>
                ((e.target as HTMLElement).style.color = "var(--muted-foreground)")
              }
            >
              {link.label}
            </a>
          ))}
          <a
            href="tel:+14032642886"
            style={{
              backgroundColor: "var(--primary)",
              color: "var(--background)",
              padding: "0.5rem 1.25rem",
              borderRadius: "var(--radius)",
              fontSize: "0.875rem",
              fontWeight: 700,
              textDecoration: "none",
              transition: "background-color 0.2s ease",
              fontFamily: "var(--font-space-grotesk, 'Space Grotesk', sans-serif)",
            }}
            onMouseEnter={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "var(--primary-dark)")
            }
            onMouseLeave={(e) =>
              ((e.target as HTMLElement).style.backgroundColor = "var(--primary)")
            }
          >
            Call Now
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{
            display: "none",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "0.5rem",
            color: "var(--foreground)",
          }}
          className="mobile-menu-btn"
          aria-label="Toggle menu"
        >
          <div
            style={{
              width: "24px",
              height: "2px",
              background: "currentColor",
              marginBottom: "5px",
              transition: "transform 0.3s",
              transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none",
            }}
          />
          <div
            style={{
              width: "24px",
              height: "2px",
              background: "currentColor",
              marginBottom: "5px",
              opacity: menuOpen ? 0 : 1,
              transition: "opacity 0.3s",
            }}
          />
          <div
            style={{
              width: "24px",
              height: "2px",
              background: "currentColor",
              transition: "transform 0.3s",
              transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none",
            }}
          />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div
          style={{
            backgroundColor: "rgba(10, 15, 26, 0.98)",
            padding: "1rem 0",
            borderTop: "1px solid var(--border)",
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{
                display: "block",
                padding: "0.75rem 1.5rem",
                color: "var(--muted-foreground)",
                textDecoration: "none",
                fontSize: "0.875rem",
              }}
            >
              {link.label}
            </a>
          ))}
          <div style={{ padding: "0.75rem 1.5rem" }}>
            <a
              href="tel:+14032642886"
              style={{
                display: "block",
                backgroundColor: "var(--primary)",
                color: "var(--background)",
                padding: "0.75rem 1.25rem",
                borderRadius: "var(--radius)",
                fontSize: "0.875rem",
                fontWeight: 700,
                textDecoration: "none",
                textAlign: "center",
              }}
            >
              Call +1 (403) 264-2886
            </a>
          </div>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </motion.nav>
  );
}
