"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const fotos = [
  { src: "/instagram/img1.jpg", alt: "Produto Vogue", likes: 2 },
  { src: "/instagram/img2.jpg", alt: "Colchao em destaque", likes: 14 },
  { src: "/instagram/img3.jpg", alt: "Conjunto Vogue", likes: 7 },
  { src: "/instagram/img4.jpg", alt: "Loja Vogue Goiania", likes: 15 },
  { src: "/instagram/img5.jpg", alt: "Produto Vogue", likes: 3 },
  { src: "/instagram/img6.jpg", alt: "Cama Box Vogue", likes: 3 },
  { src: "/instagram/img9.jpg", alt: "Cama Box Premium", likes: 4 },
  { src: "/instagram/img8.jpg", alt: "Colchao King", likes: 4 },
  { src: "/instagram/img7.jpg", alt: "Colchao Casal", likes: 10 },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.1 } },
};
const item = {
  hidden: { opacity: 0, scale: 0.95 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.55, ease: EASE } },
};

export default function GaleriaSection() {
  return (
    <section id="galeria" style={{ padding: "6rem 0", background: "var(--color-cv-bg)" }}>
      <div className="container">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: EASE }}
          style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "1.5rem", marginBottom: "2.5rem" }}
        >
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "1rem" }}>
              <span className="divider-red" />
              <span className="label">Instagram @colchaovogue</span>
            </div>
            <h2 className="heading-lg" style={{ color: "var(--color-cv-text)" }}>
              NOSSOS<br />
              <span style={{ color: "var(--color-cv-red)" }}>PRODUTOS</span>
            </h2>
          </div>
          <motion.a
            href="https://www.instagram.com/colchaovogue"
            target="_blank"
            rel="noopener noreferrer"
            style={{ display: "inline-flex", alignItems: "center", gap: "0.5rem", fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--color-cv-red)", border: "1.5px solid var(--color-cv-red)", padding: "0.6rem 1.5rem" }}
            whileHover={{ background: "var(--color-cv-red)", color: "#F0EDED" }}
            transition={{ duration: 0.2 }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
            </svg>
            Ver no Instagram
          </motion.a>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3, 1fr)",
            gap: "6px",
          }}
        >
          {fotos.map((foto, i) => (
            <motion.div
              key={i}
              variants={item}
              style={{
                position: "relative",
                aspectRatio: "1 / 1",
                overflow: "hidden",
                cursor: "pointer",
                gridColumn: i === 0 ? "span 2" : "span 1",
                gridRow: i === 0 ? "span 2" : "span 1",
              }}
              whileHover="hover"
            >
              <Image
                src={foto.src}
                alt={foto.alt}
                fill
                style={{ objectFit: "cover", transition: "transform 0.5s ease" }}
                sizes="(max-width: 768px) 100vw, 33vw"
              />
              {/* Hover overlay */}
              <motion.div
                initial={{ opacity: 0 }}
                whileHover={{ opacity: 1 }}
                transition={{ duration: 0.25 }}
                style={{
                  position: "absolute",
                  inset: 0,
                  background: "rgba(204,0,0,0.75)",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "0.5rem",
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="white">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
                <span style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: 600, color: "#fff", letterSpacing: "0.1em" }}>
                  {foto.likes} curtidas
                </span>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
          style={{ textAlign: "center", marginTop: "2.5rem" }}
        >
          <p style={{ fontFamily: "var(--font-body)", fontSize: "0.9rem", color: "var(--color-cv-muted)", marginBottom: "1.25rem" }}>
            Siga nosso Instagram para ver novidades e promocoes
          </p>
          <motion.a
            href="https://www.instagram.com/colchaovogue"
            target="_blank"
            rel="noopener noreferrer"
            style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 600, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--color-cv-red)" }}
            whileHover={{ opacity: 0.75 }}
          >
            @colchaovogue
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
