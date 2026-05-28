"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Colecao", href: "#colecao" },
  { label: "Galeria", href: "#galeria" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      animate={{
        backgroundColor: scrolled ? "rgba(8,8,8,0.95)" : "transparent",
        borderBottomColor: scrolled ? "rgba(204,0,0,0.2)" : "transparent",
      }}
      style={{
        position: "fixed",
        top: 0, left: 0, right: 0,
        zIndex: 50,
        borderBottom: "1px solid transparent",
        backdropFilter: scrolled ? "blur(16px)" : "none",
      }}
      transition={{ duration: 0.35 }}
    >
      <div className="container" style={{ height: "var(--header-h)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <motion.a
          href="#"
          style={{ display: "flex", alignItems: "baseline", gap: "0.5rem" }}
          whileHover={{ opacity: 0.85 }}
        >
          <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.6rem", fontWeight: 700, letterSpacing: "0.08em", color: "#F0EDED", textTransform: "uppercase", lineHeight: 1 }}>
            VOGUE
          </span>
          <span style={{ fontFamily: "var(--font-body)", fontSize: "0.55rem", fontWeight: 600, letterSpacing: "0.2em", color: "var(--color-cv-red)", textTransform: "uppercase" }}>
            Colchoes
          </span>
        </motion.a>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: "2rem", alignItems: "center" }} className="hidden md:flex">
          {links.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              style={{ fontFamily: "var(--font-body)", fontSize: "0.8rem", fontWeight: 500, color: "rgba(240,237,237,0.6)", letterSpacing: "0.06em", textTransform: "uppercase" }}
              whileHover={{ color: "#F0EDED" }}
              transition={{ duration: 0.15 }}
            >
              {l.label}
            </motion.a>
          ))}
          <motion.a
            href="#contato"
            style={{ background: "var(--color-cv-red)", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.75rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.6rem 1.5rem" }}
            whileHover={{ backgroundColor: "var(--color-cv-red-h)", scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            Orcamento
          </motion.a>
        </nav>

        {/* Mobile burger */}
        <motion.button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ display: "flex", flexDirection: "column", gap: "5px", background: "none", border: "none", cursor: "pointer", padding: "4px" }}
          className="md:hidden"
          aria-label="Menu"
        >
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              animate={
                menuOpen
                  ? i === 0 ? { rotate: 45, y: 7 }
                  : i === 1 ? { opacity: 0 }
                  : { rotate: -45, y: -7 }
                  : { rotate: 0, y: 0, opacity: 1 }
              }
              style={{ width: 22, height: 2, background: "var(--color-cv-red)", display: "block" }}
              transition={{ duration: 0.25 }}
            />
          ))}
        </motion.button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
            style={{ overflow: "hidden", background: "rgba(8,8,8,0.98)", borderTop: "1px solid rgba(204,0,0,0.2)" }}
          >
            <div className="container" style={{ paddingTop: "1.5rem", paddingBottom: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {links.map((l) => (
                <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}
                  style={{ fontFamily: "var(--font-body)", fontSize: "0.95rem", fontWeight: 500, color: "rgba(240,237,237,0.7)", textTransform: "uppercase", letterSpacing: "0.08em" }}>
                  {l.label}
                </a>
              ))}
              <a href="#contato" onClick={() => setMenuOpen(false)}
                style={{ background: "var(--color-cv-red)", color: "#F0EDED", fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: 600, letterSpacing: "0.1em", textTransform: "uppercase", padding: "0.875rem 1.5rem", textAlign: "center", marginTop: "0.5rem" }}>
                Orcamento
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
