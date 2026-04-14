import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About | Overdrive Rules",
  description:
    "Why overdrive rules exist for entertainment coach drivers — developed by veteran drivers from lived experience.",
};

export default function AboutPage() {
  return (
    <section className="px-6 lg:px-12 py-24 lg:py-32">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl lg:text-5xl font-black tracking-tight">
          About Overdrive Rules
        </h1>

        <div className="mt-12 rounded-2xl border border-border bg-bg-glass backdrop-blur-xl p-8 lg:p-12 space-y-6">
          <p className="text-lg text-text-muted leading-relaxed">
            Entertainment coach drivers are not truck drivers. They&apos;re not
            bus drivers. They&apos;re a specific breed of professional — one who
            transports major recording artists, headlining acts, and
            high-profile clients with zero margin for error. These people are
            trusted with VIP lives and multimillion-dollar tours. The standard
            has to match that responsibility.
          </p>

          <p className="text-lg text-text-muted leading-relaxed">
            Overdrive rules exist because DOT minimums weren&apos;t built for
            this work. DOT governs freight haulers and interstate buses. That
            framework doesn&apos;t account for the reality of touring —
            unpredictable schedules, back-to-back travel days, maintenance
            demands, and clients who need their driver sharp and ready every
            single morning.
          </p>

          <p className="text-lg text-text-muted leading-relaxed">
            The overdrive rules on this site were developed by veteran
            drivers who&apos;ve spent years on the road. They&apos;re not
            theoretical. They come from lived experience of what it actually
            takes to do this job safely, professionally, and sustainably.
          </p>

          <p className="text-lg text-text-muted leading-relaxed">
            This site is for drivers who want to know their rights, for tour
            managers who want to schedule correctly, and for companies who want
            to run a tight, compliant, professional operation.
          </p>

          <p className="text-lg text-text-muted leading-relaxed">
            When everyone understands the rules, overdrives become predictable —
            and preventable. That&apos;s the goal.
          </p>

          <div className="border-l-4 border-accent pl-6 mt-8">
            <p className="text-xl font-semibold text-text leading-relaxed">
              The rules here exist to protect drivers, protect clients, and
              protect companies. Use them.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
