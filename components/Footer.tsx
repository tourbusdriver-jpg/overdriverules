import Link from "next/link";

export default function Footer() {
  return (
    <footer className="no-print border-t border-border py-16 px-6 lg:px-12">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Logo + tagline */}
        <div>
          <div className="flex items-center gap-0.5 mb-3">
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-text">
              OVER
            </span>
            <span className="text-sm font-bold tracking-[0.2em] uppercase text-accent">
              DRIVE
            </span>
          </div>
          <p className="text-text-muted text-sm leading-relaxed">
            The rules for entertainment coach operations.
          </p>
        </div>

        {/* Nav links */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-1">
            Navigate
          </span>
          {[
            { href: "/rules", label: "Rules" },
            { href: "/faq", label: "FAQ" },
            { href: "/about", label: "About" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-text-muted hover:text-text transition-colors duration-200"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Disclaimer + copyright */}
        <div className="flex flex-col gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted mb-1">
            Disclaimer
          </span>
          <p className="text-xs text-text-muted leading-relaxed">
            This site is informational only and does not constitute legal
            advice. Consult your company and legal counsel for specific
            situations.
          </p>
          <p className="text-xs text-text-muted mt-2">
            &copy; {new Date().getFullYear()} Overdrive Rules. Built by
            drivers, for drivers.
          </p>
        </div>
      </div>
    </footer>
  );
}
