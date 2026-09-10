import { Logo } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-white/10 bg-charcoal text-silver">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-14 lg:grid-cols-[1.2fr_1fr_1fr] lg:px-10">
        <div>
          <Logo inverted />
          <p className="mt-5 max-w-xs font-serif text-xl italic text-white">
            Where Science Takes Shape.
          </p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-silver/60">
            Presence
          </p>
          <p className="mt-3 text-sm text-white">Shanghai · Singapore</p>
          <p className="mt-1 text-sm">Global Delivery</p>
        </div>
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-silver/60">
            Contact
          </p>
          <p className="mt-3 text-sm">
            <a href="mailto:hello@hcx.global" className="text-white">
              hello@hcx.global
            </a>
          </p>
          <p className="mt-1 text-sm">English</p>
        </div>
      </div>
      <div className="mx-auto flex max-w-[1400px] items-center justify-between border-t border-white/10 px-6 py-6 text-[11px] uppercase tracking-[0.18em] text-silver/50 lg:px-10">
        <p>© {new Date().getFullYear()} HCX</p>
        <p>Life sciences · Healthcare · Technology</p>
      </div>
    </footer>
  );
}
