"use client";
import { motion } from "motion/react";
import { usePathname } from "next/navigation";

/* Fade entre páginas. A chave ignora o prefixo de idioma (/en): trocar
   de idioma não recria a página do zero (isso fazia a tela "piscar").
   A troca de idioma tem a própria transição, em LangToggle. */
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname() ?? "/";
  const key = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  return (
    <motion.div
      key={key}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
    >
      {children}
    </motion.div>
  );
}
