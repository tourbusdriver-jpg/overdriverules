"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { rules, type RuleCategory } from "@/lib/rules";
import RuleCard from "./RuleCard";

const categories: (RuleCategory | "ALL")[] = [
  "ALL",
  "HOURS",
  "MILES",
  "GENERAL",
  "WEEKLY",
];

export default function RulesFilter() {
  const [active, setActive] = useState<RuleCategory | "ALL">("ALL");

  const filtered =
    active === "ALL" ? rules : rules.filter((r) => r.category === active);

  return (
    <div>
      {/* Filter pills */}
      <div className="flex flex-wrap gap-2 mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActive(cat)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border ${
              active === cat
                ? "bg-accent/15 border-accent/50 text-accent"
                : "border-border text-text-muted hover:text-text hover:border-border-accent"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Filtered rules */}
      <AnimatePresence mode="popLayout">
        <div className="space-y-8">
          {filtered.map((rule, i) => (
            <motion.div
              key={rule.number}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
            >
              <RuleCard rule={rule} variant="full" index={i} />
            </motion.div>
          ))}
        </div>
      </AnimatePresence>
    </div>
  );
}
