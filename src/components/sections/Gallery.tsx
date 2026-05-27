"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=1200&q=80",
    alt: "Auto mechanic performing engine diagnostics",
    size: "large",
  },
  {
    src: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?w=1200&q=80",
    alt: "Car engine maintenance and repair",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1543465077-db45d34b88a5?w=1200&q=80",
    alt: "Professional automotive workshop",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=1200&q=80",
    alt: "Mechanic using diagnostic equipment",
    size: "large",
  },
];

export default function Gallery() {
  return (
    <section
      id="gallery"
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
          style={{ textAlign: "center", marginBottom: "3rem" }}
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
              Our Workshop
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
            Where{" "}
            <span
              style={{
                background: "linear-gradient(135deg, var(--primary) 0%, var(--primary-light) 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Precision
            </span>{" "}
            Meets Practice
          </h2>
        </motion.div>

        {/* Bento Gallery Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "2fr 1fr 1fr",
            gridTemplateRows: "280px 280px",
            gap: "1rem",
          }}
          className="gallery-grid"
        >
          {/* Large - spans 2 rows */}
          <motion.div
            initial={{ opacity: 1, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            style={{
              gridRow: "1 / 3",
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              border: "1px solid rgba(6, 182, 212, 0.15)",
              position: "relative",
            }}
          >
            <Image
              src={galleryImages[0].src}
              alt={galleryImages[0].alt}
              fill
              style={{ objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(10,15,26,0.4) 0%, transparent 60%)",
              }}
            />
          </motion.div>

          {/* Small images */}
          {galleryImages.slice(1, 3).map((img, i) => (
            <motion.div
              key={img.src}
              initial={{ opacity: 1, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 + i * 0.1 }}
              style={{
                borderRadius: "var(--radius-lg)",
                overflow: "hidden",
                border: "1px solid rgba(6, 182, 212, 0.15)",
                position: "relative",
              }}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                style={{ objectFit: "cover" }}
              />
            </motion.div>
          ))}

          {/* Bottom right - spans 2 cols */}
          <motion.div
            initial={{ opacity: 1, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{
              gridColumn: "2 / 4",
              borderRadius: "var(--radius-lg)",
              overflow: "hidden",
              border: "1px solid rgba(6, 182, 212, 0.15)",
              position: "relative",
            }}
          >
            <Image
              src={galleryImages[3].src}
              alt={galleryImages[3].alt}
              fill
              style={{ objectFit: "cover" }}
            />
            <div
              style={{
                position: "absolute",
                inset: 0,
                background: "linear-gradient(to top, rgba(10,15,26,0.3) 0%, transparent 60%)",
              }}
            />
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .gallery-grid {
            grid-template-columns: 1fr 1fr !important;
            grid-template-rows: auto !important;
          }
          .gallery-grid > div:first-child {
            grid-row: auto !important;
            grid-column: 1 / 3 !important;
            height: 240px;
          }
          .gallery-grid > div:last-child {
            grid-column: 1 / 3 !important;
            height: 200px;
          }
          .gallery-grid > div {
            height: 180px;
          }
        }
      `}</style>
    </section>
  );
}
