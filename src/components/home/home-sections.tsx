import {
  Compass,
  Layers,
  MapPinned,
  PenTool,
  Scale,
} from "lucide-react";
import { InquiryForm } from "./inquiry-form";
import { Reveal } from "./reveal";
import { BoothThumb, NetworkVisual } from "./visuals";

const services = [
  {
    index: "01",
    title: "Exhibition Design",
    copy: "From compact booths to large-scale custom stands, we turn brand ideas into clear, engaging physical experiences.",
  },
  {
    index: "02",
    title: "Production & Build",
    copy: "Production, installation, dismantling and local execution coordinated through one integrated project team.",
  },
  {
    index: "03",
    title: "Project Management",
    copy: "One point of contact connecting design, suppliers, venues and on-site teams.",
  },
  {
    index: "04",
    title: "Global Delivery",
    copy: "Asia-Pacific expertise supported by an international production and delivery network.",
  },
];

const industries = [
  {
    title: "Biotech & Pharma",
    copy: "Brand environments for scientific narratives, pipeline conversations and global congress presence.",
    motif: "helix",
  },
  {
    title: "MedTech & Diagnostics",
    copy: "Precision spaces for devices, IVD platforms and clinical demonstration.",
    motif: "device",
  },
  {
    title: "CRO & Clinical Research",
    copy: "Quietly authoritative settings for partnership, protocol and operational credibility.",
    motif: "nodes",
  },
  {
    title: "Healthcare",
    copy: "Human-centered exhibition architecture for care brands and health systems.",
    motif: "care",
  },
  {
    title: "Technology",
    copy: "Clear spatial systems for platforms, data and next-generation scientific tools.",
    motif: "grid",
  },
];

const shows = [
  {
    name: "BIO",
    detail: "International biotechnology partnering and brand presence.",
  },
  {
    name: "DIA",
    detail: "Life sciences, regulatory and clinical research forums.",
  },
  {
    name: "EBC",
    detail: "European biotechnology and industry convenings.",
  },
  {
    name: "IVD & Diagnostics",
    detail: "Diagnostics, laboratory and MedTech exhibitions.",
  },
];

const capabilities = [
  {
    title: "Compact Booths",
    scale: "9–18 sqm",
    copy: "High-clarity presence in a compact footprint — efficient, considered and fully branded.",
    variant: "compact" as const,
  },
  {
    title: "Custom Exhibition Stands",
    scale: "18–72 sqm",
    copy: "Bespoke architecture with meeting rooms, digital surfaces and product staging.",
    variant: "custom" as const,
  },
  {
    title: "Large-Scale Exhibitions",
    scale: "72 sqm+",
    copy: "Pavilion-level environments for flagship congresses and multi-day programs.",
    variant: "large" as const,
  },
  {
    title: "Regional & Global Programs",
    scale: "Multi-market",
    copy: "One design system, adapted and delivered across successive markets.",
    variant: "program" as const,
  },
];

const apac = [
  "China",
  "Singapore",
  "Japan",
  "South Korea",
  "Southeast Asia",
  "Australia",
];

const global = ["North America", "Europe", "International Markets"];

const reasons = [
  {
    icon: Compass,
    title: "Industry Focus",
    copy: "Life sciences, healthcare and technology — where scientific credibility and brand presence must coexist.",
  },
  {
    icon: Scale,
    title: "Flexible Scale",
    copy: "From compact booths to large custom stands and multi-market programs, the same team adapts to the brief.",
  },
  {
    icon: MapPinned,
    title: "Global Execution",
    copy: "Asia-Pacific expertise with an international production network and a consistent delivery standard.",
  },
  {
    icon: Layers,
    title: "End-to-End Management",
    copy: "Design, production, installation and dismantling coordinated through one point of contact.",
  },
  {
    icon: PenTool,
    title: "Design with Purpose",
    copy: "Architecture that clarifies the science, supports conversation and presents the brand with precision.",
  },
];

export function HomeSections() {
  return (
    <>
      <section id="intro" className="relative bg-white py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/50">
              Introduction
            </p>
            <h2 className="mt-4 max-w-[14ch] text-4xl font-medium tracking-[-0.04em] text-charcoal lg:text-5xl">
              Spaces where science becomes a brand experience.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xl text-lg leading-relaxed text-charcoal/70">
              Founded in 2021, HCX is an exhibition and brand experience company
              focused on international clients — primarily European and American
              companies in biotechnology, pharmaceuticals, CRO and clinical
              research, MedTech, IVD and diagnostics, healthcare and technology.
            </p>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-charcoal/70">
              Rooted in Asia-Pacific, with offices in Shanghai and Singapore, we
              connect creative design, project management and local production
              for programs that travel.
            </p>
          </Reveal>
        </div>
      </section>

      <section id="services" className="relative bg-offwhite py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/50">
              Services
            </p>
            <h2 className="mt-4 max-w-[16ch] text-4xl font-medium tracking-[-0.04em] text-charcoal lg:text-5xl">
              From compact booths to international exhibition programs.
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-silver/70 bg-silver/70 lg:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={i * 0.05} className="h-full bg-white">
                <article className="group h-full bg-white p-8 transition duration-500 hover:bg-offwhite lg:p-10">
                  <div className="mb-10 flex items-start justify-between">
                    <span className="font-mono text-[11px] tracking-[0.2em] text-hcx">
                      {service.index}
                    </span>
                    <span className="x-mini opacity-40 transition group-hover:opacity-100" />
                  </div>
                  <h3 className="text-2xl font-medium tracking-[-0.03em] text-charcoal">
                    {service.title}
                  </h3>
                  <p className="mt-4 max-w-md text-[15px] leading-relaxed text-charcoal/65">
                    {service.copy}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="industries" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/50">
              Industries
            </p>
            <h2 className="mt-4 max-w-[18ch] text-4xl font-medium tracking-[-0.04em] text-charcoal lg:text-5xl">
              Built for European and American life science brands.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-5">
            {industries.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.06}>
                <article className="glass group flex h-full flex-col overflow-hidden rounded-[24px] p-5 transition duration-500 hover:-translate-y-1">
                  <div className={`industry-motif motif-${item.motif}`} />
                  <h3 className="mt-6 text-lg font-medium tracking-[-0.02em] text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                    {item.copy}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="experience" className="relative overflow-hidden bg-navy py-24 text-white lg:py-32">
        <div className="x-wash pointer-events-none absolute inset-0 opacity-20" />
        <div className="relative mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-silver/70">
              Industry Experience
            </p>
            <h2 className="mt-4 max-w-[16ch] text-4xl font-medium tracking-[-0.04em] lg:text-5xl">
              Familiar with the exhibitions that matter.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-silver">
              HCX has experience supporting companies across life sciences and
              healthcare exhibitions — environments where scientific dialogue,
              partnering and brand architecture must work as one.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {shows.map((show, i) => (
              <Reveal key={show.name} delay={i * 0.06}>
                <article className="rounded-[24px] border border-white/10 bg-white/[0.03] p-7">
                  <p className="font-serif text-4xl text-white">{show.name}</p>
                  <p className="mt-4 text-sm leading-relaxed text-silver">
                    {show.detail}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="capabilities" className="bg-offwhite py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/50">
              Exhibition / Booth Capabilities
            </p>
            <h2 className="mt-4 max-w-[16ch] text-4xl font-medium tracking-[-0.04em] text-charcoal lg:text-5xl">
              Architecture scaled to the brief.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-2">
            {capabilities.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.05}>
                <article className="glass grid overflow-hidden rounded-[28px] sm:grid-cols-[200px_1fr]">
                  <BoothThumb variant={item.variant} />
                  <div className="p-7">
                    <p className="font-mono text-[11px] tracking-[0.18em] text-hcx">
                      {item.scale}
                    </p>
                    <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-charcoal">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                      {item.copy}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section
        id="global-reach"
        className="relative overflow-hidden bg-navy py-24 text-white lg:py-32"
      >
        <div className="relative mx-auto grid max-w-[1400px] items-center gap-16 px-6 lg:grid-cols-[1fr_0.9fr] lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-silver/70">
              Global Reach
            </p>
            <h2 className="mt-4 text-4xl font-medium tracking-[-0.04em] lg:text-5xl">
              Rooted in Asia-Pacific.
              <span className="mt-2 block font-serif italic">Connected globally.</span>
            </h2>
            <p className="mt-6 max-w-lg text-base leading-relaxed text-silver">
              Offices in Shanghai and Singapore. Delivery across Asia-Pacific
              and international markets — one partner, a consistent standard.
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-sky">
                  Asia-Pacific
                </p>
                <ul className="mt-4 space-y-2 text-sm text-silver">
                  {apac.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="text-[11px] uppercase tracking-[0.22em] text-sky">
                  Global
                </p>
                <ul className="mt-4 space-y-2 text-sm text-silver">
                  {global.map((place) => (
                    <li key={place}>{place}</li>
                  ))}
                </ul>
              </div>
            </div>
            <p className="mt-12 font-serif text-2xl leading-snug text-white">
              One partner.
              <br />
              Multiple markets.
              <br />
              Consistent delivery.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <NetworkVisual />
          </Reveal>
        </div>
      </section>

      <section id="why" className="bg-white py-24 lg:py-32">
        <div className="mx-auto max-w-[1400px] px-6 lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/50">
              Why HCX
            </p>
            <h2 className="mt-4 max-w-[14ch] text-4xl font-medium tracking-[-0.04em] text-charcoal lg:text-5xl">
              Precision at every scale.
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px overflow-hidden rounded-[28px] border border-silver/70 bg-silver/70 sm:grid-cols-2 lg:grid-cols-5">
            {reasons.map((item, i) => (
              <Reveal key={item.title} delay={i * 0.04} className="h-full bg-white">
                <article className="h-full bg-white p-7">
                  <item.icon
                    className="h-5 w-5 text-hcx"
                    strokeWidth={1.5}
                    aria-hidden
                  />
                  <h3 className="mt-8 text-lg font-medium tracking-[-0.02em] text-charcoal">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/65">
                    {item.copy}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="relative bg-offwhite py-24 lg:py-32">
        <div className="mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-charcoal/50">
              About HCX
            </p>
            <h2 className="mt-4 text-4xl font-medium tracking-[-0.04em] text-charcoal lg:text-5xl">
              Shanghai. Singapore. The world.
            </h2>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="max-w-2xl space-y-6 text-lg leading-relaxed text-charcoal/70">
              <p>
                Founded in 2021, HCX is an exhibition and brand experience
                company serving life sciences, healthcare and technology
                companies worldwide.
              </p>
              <p>
                From Shanghai and Singapore to international markets, we bring
                together creative design, project management and local
                production to create spaces where brands, science and people
                connect.
              </p>
            </div>
            <dl className="mt-12 grid gap-8 sm:grid-cols-3">
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-charcoal/45">
                  Founded
                </dt>
                <dd className="mt-2 font-serif text-3xl text-charcoal">2021</dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-charcoal/45">
                  Offices
                </dt>
                <dd className="mt-2 font-serif text-3xl text-charcoal">
                  Shanghai · Singapore
                </dd>
              </div>
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-charcoal/45">
                  Focus
                </dt>
                <dd className="mt-2 font-serif text-3xl text-charcoal">
                  International
                </dd>
              </div>
            </dl>
          </Reveal>
        </div>
      </section>

      <section id="contact" className="relative overflow-hidden bg-navy py-24 text-white lg:py-32">
        <div className="arch-grid pointer-events-none absolute inset-0 opacity-[0.08]" />
        <div className="relative mx-auto grid max-w-[1400px] gap-16 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-10">
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.32em] text-silver/70">
              Project Inquiry
            </p>
            <h2 className="mt-4 text-4xl font-medium tracking-[-0.04em] lg:text-5xl">
              Planning your next exhibition?
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-silver">
              Tell us where you&apos;re going and what you want to achieve.
            </p>
            <div className="mt-12 space-y-5 text-sm text-silver">
              <p>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-sky">
                  Email
                </span>
                <a href="mailto:hello@hcx.global" className="mt-1 inline-block">
                  hello@hcx.global
                </a>
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-sky">
                  Shanghai
                </span>
                +86 (21) 0000 0000
              </p>
              <p>
                <span className="block text-[11px] uppercase tracking-[0.2em] text-sky">
                  Singapore
                </span>
                +65 0000 0000
              </p>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <InquiryForm />
          </Reveal>
        </div>
      </section>
    </>
  );
}
