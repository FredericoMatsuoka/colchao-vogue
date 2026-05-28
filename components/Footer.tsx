"use client";

import { motion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number];

const links = {
  Produtos: ["Colchao Solteiro", "Colchao Casal", "Colchao Queen", "Colchao King", "Cama Box", "Kits Completos"],
  Empresa: ["Sobre Nos", "Nossa Historia", "Trabalhe Conosco"],
  Suporte: ["Garantia e Politicas", "Trocas e Devolucoes", "Rastrear Pedido", "FAQ"],
};

export default function Footer() {
  return (
    <footer style={{ background: "var(--color-cv-surface)", borderTop: "1px solid rgba(204,0,0,0.15)" }}>
      <div className="container" style={{ paddingTop: "3.5rem" }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65, ease: EASE }}
          style={{ display: "grid", gridTemplateColumns: "1.5fr 1fr 1fr 1fr", gap: "2.5rem", paddingBottom: "3rem", borderBottom: "1px solid rgba(240,237,237,0.06)" }}
        >
          {/* Brand */}
          <div>
            <div style={{ marginBottom: "1.25rem" }}>
              <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", color: "#F0EDED", lineHeight: 1 }}>VOGUE</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.55rem", fontWeight: 600, letterSpacing: "0.2em", color: "var(--color-cv-red)", textTransform: "uppercase", marginTop: "3px" }}>Colchoes</div>
            </div>
            <p className="body-text" style={{ marginBottom: "1.5rem", fontSize: "0.85rem" }}>
              Ha mais de 15 anos levando qualidade e conforto para Goiania e regiao. Visite nossa loja no Parque Oeste Industrial.
            </p>
            <div style={{ display: "flex", gap: "0.6rem" }}>
              {[
                { label: "IG", href: "https://www.instagram.com/colchaovogue" },
                { label: "FB", href: "#" },
                { label: "WA", href: "https://wa.me/556299999999" },
              ].map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ width: 36, height: 36, border: "1.5px solid rgba(204,0,0,0.25)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-body)", fontSize: "0.62rem", fontWeight: 700, color: "var(--color-cv-muted)", letterSpacing: "0.05em" }}
                  whileHover={{ borderColor: "var(--color-cv-red)", color: "var(--color-cv-red)" }}
                  transition={{ duration: 0.15 }}
                >
                  {s.label}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Link groups */}
          {Object.entries(links).map(([group, items]) => (
            <div key={group}>
              <div style={{ fontFamily: "var(--font-body)", fontSize: "0.65rem", fontWeight: 700, letterSpacing: "0.18em", textTransform: "uppercase", color: "var(--color-cv-red)", marginBottom: "1.25rem" }}>
                {group}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "0.65rem" }}>
                {items.map((item) => (
                  <motion.a
                    key={item}
                    href="#"
                    style={{ fontFamily: "var(--font-body)", fontSize: "0.85rem", color: "var(--color-cv-muted)" }}
                    whileHover={{ color: "var(--color-cv-text)", x: 4 }}
                    transition={{ duration: 0.15 }}
                  >
                    {item}
                  </motion.a>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Bottom */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "1.5rem 0", flexWrap: "wrap", gap: "0.75rem" }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "rgba(240,237,237,0.2)" }}>
            2025 Colchao Vogue. Todos os direitos reservados. CNPJ: 00.000.000/0001-00
          </span>
          <div style={{ display: "flex", gap: "1.5rem" }}>
            {["Privacidade", "Termos de Uso"].map((l) => (
              <motion.a key={l} href="#" style={{ fontFamily: "var(--font-body)", fontSize: "0.75rem", color: "rgba(240,237,237,0.2)" }}
                whileHover={{ color: "rgba(240,237,237,0.5)" }} transition={{ duration: 0.15 }}>
                {l}
              </motion.a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
