"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const links = {
  Produtos: ["Colchao Solteiro", "Colchao Casal", "Colchao Queen", "Colchao King", "Cama Box", "Kits Completos"],
  Empresa: ["Sobre Nos", "Nossa Historia", "Blog do Sono", "Trabalhe Conosco"],
  Suporte: ["Garantia e Politicas", "Trocas e Devolucoees", "Rastrear Pedido", "FAQ"],
};

export default function Footer() {
  return (
    <footer style={{ background: "var(--color-cv-dark-2)", borderTop: "1px solid rgba(248,246,241,0.06)", paddingTop: "4rem" }}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: "3rem", paddingBottom: "3.5rem", borderBottom: "1px solid rgba(248,246,241,0.06)" }}
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "1.25rem" }}>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.6rem", fontWeight: 500, letterSpacing: "0.06em", color: "#F8F6F1", lineHeight: 1 }}>VOGUE</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.55rem", fontWeight: 600, letterSpacing: "0.25em", color: "var(--color-cv-gold)", textTransform: "uppercase", marginTop: "3px" }}>Colchoes</div>
            </div>
            <p style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", color: "rgba(248,246,241,0.4)", lineHeight: 1.7, marginBottom: "1.75rem" }}>
              Ha mais de 15 anos transformando o sono dos brasileiros com qualidade, tecnologia e conforto incomparaveis.
            </p>
            <div style={{ display: "flex", gap: "0.75rem" }}>
              {["IG", "FB", "YT"].map((s) => (
                <motion.a
                  key={s}
                  href="#"
                  style={{ width: 36, height: 36, border: "1px solid rgba(248,246,241,0.12)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-body)", fontSize: "0.65rem", fontWeight: 600, color: "rgba(248,246,241,0.45)", letterSpacing: "0.05em" }}
                  whileHover={{ borderColor: "var(--color-cv-gold)", color: "var(--color-cv-gold)" }}
                  transition={{ duration: 0.2 }}
                >
                  {s}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.7rem", fontWeight: 600, letterSpacing: "0.15em", color: "rgba(248,246,241,0.4)", textTransform: "uppercase", marginBottom: "1.25rem" }}>
                {group}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
                {items.map((item) => (
                  <motion.a
                    key={item}
                    href="#"
                    style={{ fontFamily: "var(--font-body)", fontSize: "0.88rem", color: "rgba(248,246,241,0.5)", display: "block" }}
                    whileHover={{ color: "rgba(248,246,241,0.9)", x: 4 }}
                    transition={{ duration: 0.2 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 0", flexWrap: "wrap", gap: "1rem" }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "rgba(248,246,241,0.25)" }}>
            2025 Colchao Vogue. Todos os direitos reservados.
          </span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Privacidade", "Termos de Uso"].map((l) => (
              <motion.a
                key={l}
                href="#"
                style={{ fontFamily: "var(--font-body)", fontSize: "0.78rem", color: "rgba(248,246,241,0.25)" }}
                whileHover={{ color: "rgba(248,246,241,0.6)" }}
                transition={{ duration: 0.2 }}
              >
                {l}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
