import type { Metadata } from "next";
import Image from "next/image";
import Reveal from "@/components/motion/Reveal";
import RevealImage from "@/components/motion/RevealImage";
import CampaignTracking from "@/components/new-year/CampaignTracking";
import HeroVideo from "@/components/new-year/HeroVideo";
import { inrFormatter } from "@/lib/booking";
import { newYear } from "@/lib/newYear";
import { site, whatsappLink } from "@/lib/site";

const description =
  "New Year 2027 package at The Barns Resort, Bhimtal. 2 nights from ₹24,999 with DJ party, bonfire, gala dinner and breakfast. Check-in 31 Dec 2026.";

export const metadata: Metadata = {
  title: "New Year 2027 Package in Bhimtal",
  description,
  alternates: { canonical: newYear.path },
  openGraph: {
    type: "website",
    siteName: site.name,
    title: "New Year 2027 at The Barns Resort, Bhimtal",
    description,
    url: newYear.path,
    images: [{ url: "/media/gallery/1.jpg", width: 1500, height: 1000 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "New Year 2027 at The Barns Resort, Bhimtal",
    description,
    images: ["/media/gallery/1.jpg"],
  },
};

const highlights = [
  { value: "2 Nights", label: "3 days" },
  { value: "31 Dec", label: "Check-in" },
  { value: "DJ Party", label: "Bonfire on the 31st" },
  { value: "Gala Dinner", label: "Included" },
];

const details = [
  "2 nights and 3 days: check-in 31 Dec 2026, check-out 2 Jan 2027.",
  "Prices are per package for 2 nights, as shown for each suite.",
  "Includes the 31st night celebrations: DJ party, bonfire, 2 snacks, soft drinks, dinner, breakfast and gala dinner.",
  "Confirm your booking with our team before travel.",
];

const button =
  "inline-flex items-center justify-center px-7 py-4 text-center text-[0.78rem] font-medium uppercase tracking-[0.16em] transition-colors duration-500";

export default function NewYearPage() {
  return (
    <>
      <CampaignTracking campaign="new-year-2027" />

      {/* Hero */}
      <section className="relative flex min-h-[92svh] items-end overflow-hidden bg-espresso text-cream">
        <HeroVideo />
        <div className="absolute inset-0 bg-gradient-to-t from-espresso/90 via-espresso/45 to-espresso/45" />
        <div className="relative mx-auto w-full max-w-[1320px] px-5 pb-14 pt-32 sm:px-8 sm:pb-20">
          <p className="text-[0.8rem] font-medium uppercase leading-relaxed tracking-[0.18em] text-cream">
            {newYear.dates}
          </p>
          <h1 className="font-display display-xl mt-5 max-w-[14ch]">
            New Year 2027,{" "}
            <span className="font-display-italic">above Bhimtal Lake</span>
          </h1>
          <p className="subhead measure-sm mt-6 text-cream/85">
            Two nights in our barn-style suites, a DJ party and bonfire on the
            31st, a gala dinner, and mountain mornings in the Kumaon hills.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a
              href={whatsappLink(newYear.message)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} bg-bronze-soft text-espresso hover:bg-cream`}
            >
              WhatsApp to book
            </a>
            <a
              href="#packages"
              className={`${button} border border-cream/40 hover:bg-cream hover:text-espresso`}
            >
              See packages from {inrFormatter.format(newYear.packages[0].priceINR)}
            </a>
          </div>
        </div>
      </section>

      {/* At a glance */}
      <section className="border-b border-line bg-sand">
        <dl className="mx-auto grid max-w-[1320px] grid-cols-2 gap-x-6 gap-y-8 px-5 py-10 sm:px-8 md:grid-cols-4">
          {highlights.map((h) => (
            <div key={h.value} className="flex flex-col-reverse">
              <dt className="mt-2 text-[0.72rem] uppercase tracking-[0.16em] text-ink/65">
                {h.label}
              </dt>
              <dd className="font-display text-[clamp(1.4rem,2.4vw,2rem)] leading-none text-ink">
                {h.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Packages */}
      <section
        id="packages"
        className="scroll-mt-20 bg-sand py-[clamp(4rem,10vh,8rem)]"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <p className="eyebrow">New Year packages</p>
          <h2 className="font-display display-lg mt-4 text-ink">
            Choose your suite for the 31st
          </h2>
          <p className="measure mt-5 text-[1.02rem] leading-relaxed text-ink/75">
            Each package covers 2 nights and 3 days, with the 31st night
            celebrations, dinner, breakfast and the gala dinner. Prices are for
            the full package.
          </p>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {newYear.packages.map((p) => (
              <article
                key={p.name}
                className={`flex flex-col ${
                  p.featured ? "bg-ink text-cream" : "bg-sand-deep text-ink"
                }`}
              >
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={p.image}
                    alt={p.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col p-6 sm:p-7">
                  <h3 className="font-display text-[1.5rem] leading-tight">
                    {p.name}
                  </h3>
                  <p
                    className={`mt-3 text-[0.96rem] leading-relaxed ${
                      p.featured ? "text-cream/75" : "text-ink/75"
                    }`}
                  >
                    {p.blurb}
                  </p>
                  <p className="mt-auto pt-7 font-display text-[2.1rem] leading-none">
                    {inrFormatter.format(p.priceINR)}
                  </p>
                  <p
                    className={`mt-2 text-[0.84rem] ${
                      p.featured ? "text-cream/70" : "text-ink/65"
                    }`}
                  >
                    for 2 nights, New Year package
                  </p>
                  <a
                    href={whatsappLink(`Hi, I want the ${p.name} for New Year 2027`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-package={p.name}
                    aria-label={`Book the ${p.name} on WhatsApp`}
                    className={`${button} mt-6 ${
                      p.featured
                        ? "bg-bronze-soft text-espresso hover:bg-cream"
                        : "bg-ink text-sand hover:bg-bronze-soft hover:text-espresso"
                    }`}
                  >
                    Book this suite
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 31st night */}
      <section className="bg-espresso py-[clamp(4rem,10vh,8rem)] text-cream">
        <div className="mx-auto grid max-w-[1320px] gap-12 px-5 sm:px-8 md:grid-cols-12 md:items-center md:gap-10">
          <div className="md:col-span-6">
            <p className="eyebrow text-bronze-soft">31st night at The Barns</p>
            <h2 className="font-display display-lg mt-5">
              Welcome 2027 <span className="font-display-italic">in the hills</span>
            </h2>
            <p className="subhead measure-sm mt-6 text-cream/85">
              Ring in the new year with a DJ party, a bonfire under the stars
              and a gala dinner in the hills above Bhimtal Lake.
            </p>
            <Reveal as="ul" className="mt-9 border-t border-line-cream">
              {newYear.inclusions.map((i) => (
                <li
                  key={i.item}
                  className="flex items-baseline justify-between gap-6 border-b border-line-cream py-4"
                >
                  <span className="font-display text-[1.15rem]">{i.item}</span>
                  <span className="text-right text-[0.84rem] text-bronze-soft">
                    {i.note}
                  </span>
                </li>
              ))}
            </Reveal>
          </div>
          <div className="md:col-span-5 md:col-start-8">
            <RevealImage
              src="/media/gallery/2.jpg"
              alt="The Barns Resort lit up on the hillside at night"
              className="aspect-[4/5] w-full"
              sizes="(max-width: 768px) 100vw, 40vw"
            />
          </div>
        </div>
      </section>

      {/* Book */}
      <section className="bg-sand-deep py-[clamp(4rem,10vh,7rem)] text-center">
        <div className="mx-auto max-w-[900px] px-5 sm:px-8">
          <p className="eyebrow">Book your stay</p>
          <h2 className="font-display display-lg mt-4 text-ink">
            Reserve your New Year stay
          </h2>
          <p className="subhead mx-auto mt-5 max-w-[40ch] text-ink/80">
            Call or WhatsApp us to confirm availability and book your New Year
            2027 package.
          </p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={`tel:${site.whatsappRaw}`}
              className={`${button} bg-ink text-sand hover:bg-bronze-soft hover:text-espresso`}
            >
              Call {site.whatsappDisplay}
            </a>
            <a
              href={whatsappLink(newYear.message)}
              target="_blank"
              rel="noopener noreferrer"
              className={`${button} border border-ink/30 text-ink hover:bg-ink hover:text-sand`}
            >
              WhatsApp us
            </a>
          </div>
          <p className="mt-8 text-[0.88rem] text-ink/65">
            {site.address.line1}, Bhimtal, {site.address.region} ·{" "}
            <a
              href={site.mapsLink}
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4"
            >
              Open in Google Maps
            </a>
          </p>
        </div>
      </section>

      {/* Details */}
      <section className="bg-sand py-[clamp(3.5rem,8vh,6rem)]">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <h2 className="font-display display-md text-ink">Package details</h2>
          <ol className="mt-7 border-t border-line">
            {details.map((d, i) => (
              <li
                key={d}
                className="grid grid-cols-[2.5rem_1fr] items-baseline border-b border-line py-4 text-[0.98rem] leading-relaxed text-ink/75"
              >
                <span className="font-display text-ink">{i + 1}</span>
                <span className="measure">{d}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  );
}
