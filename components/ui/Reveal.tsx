"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  className?: string;
  /**
   * Para o topo da página (hero): a entrada roda só com CSS, então o conteúdo
   * já vem visível no HTML do servidor e não espera o JavaScript carregar.
   */
  immediate?: boolean;
};

export function Reveal({ children, delay = 0, className = "", immediate = false }: RevealProps) {
  if (immediate) {
    return (
      <div className={`reveal-immediate ${className}`.trim()} style={{ animationDelay: `${delay}s` }}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.55, ease: "easeOut", delay }}
    >
      {children}
    </motion.div>
  );
}
