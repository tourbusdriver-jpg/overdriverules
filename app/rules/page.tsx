import type { Metadata } from "next";
import RulesFilter from "@/components/RulesFilter";

export const metadata: Metadata = {
  title: "The Rules | Overdrive Rules",
  description:
    "All 7 entertainment coach overdrive rules — miles thresholds, hours limits, co-driver rules, and the 70-hour clock explained.",
};

export default function RulesPage() {
  return (
    <section className="px-6 lg:px-12 py-24 lg:py-32">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-black tracking-tight">
          The Rules
        </h1>
        <p className="text-text-muted mt-4 text-lg max-w-2xl leading-relaxed">
          Everything you need to know about entertainment coach overdrive
          rules.
        </p>
        <p className="text-text-muted/60 text-sm mt-2">
          Last updated: April 2026
        </p>

        <div className="mt-12">
          <RulesFilter />
        </div>
      </div>
    </section>
  );
}
