import type { Metadata } from "next";
import { faqItems } from "@/lib/rules";
import FAQItem from "@/components/FAQItem";

export const metadata: Metadata = {
  title: "FAQ | Overdrive Rules",
  description:
    "Common questions about entertainment coach overdrive rules — timed overdrives, co-drivers, deadheads, and wait time.",
};

export default function FAQPage() {
  return (
    <section className="px-6 lg:px-12 py-24 lg:py-32">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-black tracking-tight">
          Frequently Asked Questions
        </h1>
        <p className="text-text-muted mt-4 text-lg">
          Common situations. Straight answers.
        </p>

        <div className="mt-12">
          {faqItems.map((item, i) => (
            <FAQItem key={i} item={item} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
