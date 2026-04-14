import Link from "next/link";
import Hero from "@/components/Hero";
import RuleCard from "@/components/RuleCard";
import { rules } from "@/lib/rules";

export default function Home() {
  return (
    <>
      <Hero />

      {/* Divider */}
      <div className="w-full h-px bg-gradient-to-r from-transparent via-border-accent to-transparent" />

      {/* Rules preview section */}
      <section className="px-6 lg:px-12 py-24 lg:py-32">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl lg:text-4xl font-black tracking-tight">
            The Rules
          </h2>
          <p className="text-text-muted mt-3 text-lg">
            7 rules. No exceptions.
          </p>

          {/* Bento grid */}
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Row 1: Rule 1 spans 2, Rule 2 spans 1 */}
            <div className="lg:col-span-2">
              <RuleCard rule={rules[0]} variant="preview" index={0} />
            </div>
            <div>
              <RuleCard rule={rules[1]} variant="preview" index={1} />
            </div>

            {/* Row 2: 3 equal cards */}
            <div>
              <RuleCard rule={rules[2]} variant="preview" index={2} />
            </div>
            <div>
              <RuleCard rule={rules[3]} variant="preview" index={3} />
            </div>
            <div>
              <RuleCard rule={rules[4]} variant="preview" index={4} />
            </div>

            {/* Row 3: Rule 6 spans 2, Rule 7 spans 1 */}
            <div className="lg:col-span-2">
              <RuleCard rule={rules[5]} variant="preview" index={5} />
            </div>
            <div>
              <RuleCard rule={rules[6]} variant="preview" index={6} />
            </div>
          </div>

          {/* Bottom CTA */}
          <div className="mt-16 flex justify-center">
            <div className="text-center rounded-2xl border border-border bg-bg-glass backdrop-blur-xl p-10 max-w-lg">
              <h3 className="text-2xl font-bold">Ready to know every rule?</h3>
              <p className="text-text-muted mt-3">
                Full breakdown of all 7 overdrive rules — with key points
                and real scenarios.
              </p>
              <Link
                href="/rules"
                className="inline-block mt-6 bg-accent hover:bg-accent/90 text-text font-semibold px-8 py-3 rounded-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_30px_rgba(192,57,43,0.3)]"
              >
                View All Rules
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
