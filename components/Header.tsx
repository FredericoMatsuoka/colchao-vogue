"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const links = [
  { label: "Coleção", href: "#colecao" },
  { label: "Tecnologia", href: "#tecnologia" },
  { label: "Sobre", href: "#sobre" },
  { label: "Contato", href: "#contato" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      animate={{
        backgroundColor: scrolled ? "rgba(248, 246, 241, 0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(12px)" : "blur(0px)",
        borderBottom: scrolled
          ? "1px solid rgba(26,26,24,0.1)"
          : "1px solid transparent",
      }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 50 }}
    >
      <div className="container" style={{ height: "var(--header-h)", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        {/* Logo */}
        <motion.a
          href="#"
          style={{ display: "flex", flexDirection: "column", gap: "2px" }}
          whileHover={{ opacity: 0.75 }}
          transition={{ duration: 0.2 }}
        >
          <span style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", fontWeight: 500, letterSpacing: "0.06em", color: "var(--color-cv-text)", lineHeight: 1 }}>
            VOGUE
          </span>
          <span style={{ fontFamily: "var(--font-body)", fontSize: "0.55rem", fontWeight: 600, letterSpacing: "0.25em", color: "var(--color-cv-green)", textTransform: "uppercase" }}>
            Colchoes
          </span>
        </motion.a>

        {/* Desktop nav */}
        <nav style={{ display: "flex", gap: "2.5rem", alignItems: "center" }} className="hidden md:flex">
          {links.map((l) => (
            <motion.a
              key={l.href}
              href={l.href}
              style={{ fontFamily: "var(--font-body)", fontSize: "0.82rem", fontWeight: 500, color: "var(--color-cv-text)", letterSpacing: "0.04em" }}
              whileHover={{ color: "var(--color-cv-green)" }}
              transition={{ duration: 0.2 }}
            >
              {l.label}
            </motion.a>
          ))}
          <motion.a
            href="#contato"
            style={{
              background: "var(--color-cv-green)",
              color: "#F8F6F1",
              fontFamily: "var(--font-body)",
              fontSize: "0.8rem",
              fontWeight: 500,
              letterSpacing: "0.08em",
              padding: "0.625rem 1.5rem",
            }}
            whileHover={{ scale: 1.03, backgroundColor: "var(--color-cv-green-l)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
          >
            Ver Produtos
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
                  ? i === 0
                    ? { rotate: 45, y: 7 }
                    : i === 1
                    ? { opacity: 0 }
                    : { rotate: -45, y: -7 }
                  : { rotate: 0, y: 0, opacity: 1 }
              }
              style={{ width: 22, height: 1.5, background: "var(--color-cv-text)", display: "block" }}
              transition={{ duration: 0.25 }}
            />
          ))}
        </motion.button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] }}
            style={{ overflow: "hidden", background: "rgba(248,246,241,0.97)", borderTop: "1px solid var(--color-cv-border)" }}
          >
            <div className="container" style={{ paddingTop: "1.5rem", paddingBottom: "2rem", display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setMenuOpen(false)}
                  style={{ fontFamily: "var(--font-body)", fontSize: "1rem", fontWeight: 500, color: "var(--color-cv-text)" }}
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contato"
                onClick={() => setMenuOpen(false)}
                style={{ background: "var(--color-cv-green)", color: "#F8F6F1", fontFamily: "var(--font-body)", fontSize: "0.85rem", fontWeight: 500, padding: "0.875rem 1.5rem", textAlign: "center", marginTop: "0.5rem" }}
              >
                Ver Produtos
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
