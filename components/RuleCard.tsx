"use client";

import { motion } from "framer-motion";
import type { Rule } from "@/lib/rules";
import { categoryStyles } from "@/lib/rules";

interface RuleCardProps {
  rule: Rule;
  variant: "preview" | "full";
  index: number;
}

export default function RuleCard({ rule, variant, index }: RuleCardProps) {
  const styles = categoryStyles[rule.category];

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -4 }}
      className={`group relative overflow-hidden rounded-2xl border border-border bg-bg-glass backdrop-blur-xl p-6 lg:p-8 transition-all duration-300 hover:border-border-accent hover:shadow-[0_0_30px_rgba(192,57,43,0.1)] scroll-mt-20 ${
        variant === "preview" ? "cursor-default" : ""
      }`}
      id={variant === "full" ? `rule-${rule.number}` : undefined}
    >
      {/* Gradient top line */}
      <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-border-accent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      {/* Watermark number */}
      <span className="absolute top-2 right-4 text-[100px] lg:text-[120px] font-black text-text/[0.03] leading-none select-none pointer-events-none">
        {rule.number}
      </span>

      {/* Category tag */}
      <span
        className={`inline-block text-[11px] tracking-[0.15em] font-semibold px-3 py-1 rounded-full border ${styles.border} ${styles.text} ${styles.bg} uppercase`}
      >
        {rule.category}
      </span>

      {/* Title */}
      <h3 className="text-xl lg:text-2xl font-bold mt-4 relative z-10">
        {rule.title}
      </h3>

      {variant === "full" && (
        <>
          {/* Body */}
          <p className="text-text-muted leading-relaxed mt-4 whitespace-pre-line break-words">
            {rule.body}
          </p>

          {/* Key points */}
          <ul className="mt-6 space-y-3">
            {rule.keyPoints.map((point, i) => (
              <li key={i} className="flex items-start gap-3 text-sm">
                <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                <span className="text-text-muted leading-relaxed">{point}</span>
              </li>
            ))}
          </ul>
        </>
      )}

      {variant === "preview" && (
        <p className="text-text-muted text-sm mt-3 line-clamp-2">
          {rule.body.split("\n")[0]}
        </p>
      )}
    </motion.article>
  );
}
