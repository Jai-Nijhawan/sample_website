import TextReveal from "@/components/motion/TextReveal";
import Reveal from "@/components/motion/Reveal";
import RevealImage from "@/components/motion/RevealImage";
import Reserve from "@/components/site/Reserve";
import KainchiRoute from "@/components/home/KainchiRoute";
import { whatsappLink } from "@/lib/site";

// Kainchi Dham chapter: the pilgrimage to Neem Karoli Baba's ashram, 19 km
// from the resort. Animated road map, the story of the ashram, and a darshan
// day planned around a stay at The Barns.
// Photographs are from Wikimedia Commons; the Creative Commons ones require
// the credit shown beneath each, and the portrait is credited the same way.
const photos = {
  ashram: {
    src: "/media/kainchi/ashram.jpg",
    alt: "The temples and ashram of Kainchi Dham beneath a pine-covered hillside, above the Shipra",
    author: "Lalit.bhandari86",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Kaichi_dham.jpg",
  },
  portrait: {
    src: "/media/kainchi/maharaj-ji.jpg",
    alt: "Neem Karoli Baba wrapped in his checked blanket, smiling, beside a railing in the hills",
    author: "Prabhard",
    license: "Public domain",
    licenseUrl: "https://commons.wikimedia.org/wiki/File:Neemkaroli_14.jpg",
    source: "https://commons.wikimedia.org/wiki/File:Neemkaroli_14.jpg",
  },
  temple: {
    src: "/media/kainchi/temple.jpg",
    alt: "The red and saffron shikhara of the Hanuman temple at Kainchi Dham",
    author: "Nickk Bisht",
    license: "CC BY-SA 4.0",
    licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
    source: "https://commons.wikimedia.org/wiki/File:Kainchi_Dhaam_Neem_Karoli_Temple.jpg",
  },
};

function Caption({
  text,
  photo,
}: {
  text: string;
  photo: (typeof photos)[keyof typeof photos];
}) {
  return (
    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
      <p className="text-[0.72rem] uppercase tracking-[0.16em] text-cream/55">{text}</p>
      <p className="text-[0.66rem] text-cream/35">
        Photo:{" "}
        <a href={photo.source} target="_blank" rel="noopener noreferrer" className="link-underline">
          {photo.author}
        </a>
        , cropped,{" "}
        <a href={photo.licenseUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
          {photo.license}
        </a>
      </p>
    </div>
  );
}

const stats = [
  { value: "19 km", label: "From our door" },
  { value: "~45 min", label: "By road, via Bhowali" },
  { value: "Since 1964", label: "Maharaj-ji's ashram" },
];

const day = [
  { time: "6:30", text: "Masala chai on your balcony while the valley is still blue." },
  { time: "7:00", text: "Set off through the pines — we'll gladly arrange a car." },
  { time: "7:45", text: "Darshan at Kainchi Dham, before the day's crowds arrive." },
  { time: "11:00", text: "Pause at Bhowali's fruit market on the drive back." },
  { time: "13:00", text: "A Kumaoni lunch at The Barns, then an unhurried afternoon by the lake." },
  { time: "18:00", text: "Tea on the rooftop as the sun goes down behind the ridge." },
];

const notes = [
  {
    title: "Foundation Day, 15 June",
    body: "Lakhs of devotees gather for the annual bhandara. If you plan to be here for it, book your room early.",
  },
  {
    title: "Go early",
    body: "Mornings, especially on weekdays, are the calmest time for darshan.",
  },
  {
    title: "Temple etiquette",
    body: "Dress modestly, and keep your phone away inside the temple.",
  },
];

export default function KainchiDham() {
  return (
    <section id="kainchi-dham" className="overflow-hidden bg-espresso py-[clamp(5rem,12vh,10rem)] text-cream">
      <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
        {/* Opening */}
        <div className="grid gap-10 md:grid-cols-12 md:items-end md:gap-10">
          <div className="md:col-span-7">
            <p className="eyebrow text-bronze-soft">03 — The Pilgrimage</p>
            <TextReveal as="h2" className="font-display display-lg mt-6">
              Morning darshan at
              <br />
              <span className="font-display-italic">Kainchi Dham</span>,
              <br />
              evening in the hills
            </TextReveal>
          </div>
          <Reveal className="md:col-span-5 md:pb-3">
            <p className="subhead text-cream/85">
              Neem Karoli Baba&apos;s ashram is just 19 km from The Barns — a
              pine-scented drive through Bhowali, down to the banks of the
              Shipra. Take Maharaj-ji&apos;s darshan in the quiet of the
              morning, and be back in time for lunch.
            </p>
          </Reveal>
        </div>

        {/* The ashram */}
        <div className="mt-14 md:mt-20">
          <RevealImage
            src={photos.ashram.src}
            alt={photos.ashram.alt}
            className="aspect-[4/3] w-full md:aspect-[21/9]"
            imgClassName="object-[50%_58%]"
            sizes="(max-width: 1320px) 100vw, 1320px"
            quality={90}
            parallax
          />
          <Caption text="Kainchi Dham, in the pine valley of the Shipra" photo={photos.ashram} />
        </div>

        {/* The road */}
        <div className="mt-14 border-y border-[var(--line-cream)] py-8 md:mt-20 md:py-10">
          <div className="mb-4 flex items-center justify-between text-[0.7rem] uppercase tracking-[0.2em] text-cream/50">
            <span>The road to Kainchi</span>
            <span className="hidden sm:inline">Bhimtal · Bhowali · Kainchi</span>
          </div>
          <KainchiRoute />
        </div>

        <Reveal className="grid border-b border-[var(--line-cream)] md:grid-cols-3">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`flex items-baseline justify-between gap-4 py-5 md:block md:py-8 ${
                i ? "border-t border-[var(--line-cream)] md:border-t-0 md:border-l md:pl-8" : ""
              }`}
            >
              <p className="font-display text-[clamp(1.6rem,4vw,2.6rem)] leading-none">
                {s.value}
              </p>
              <p className="text-right text-[0.7rem] uppercase tracking-[0.16em] text-cream/55 md:mt-3 md:text-left md:text-[0.72rem]">
                {s.label}
              </p>
            </div>
          ))}
        </Reveal>

        {/* Maharaj-ji */}
        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-5">
            <div className="max-w-[440px]">
              <RevealImage
                src={photos.portrait.src}
                alt={photos.portrait.alt}
                className="aspect-[453/640] w-full"
                sizes="(max-width: 768px) 100vw, 440px"
                quality={90}
              />
              <Caption text="Neem Karoli Baba — Maharaj-ji" photo={photos.portrait} />
            </div>
          </div>

          <div className="md:col-span-6 md:col-start-7 md:pt-10">
            <p className="eyebrow text-bronze-soft">The saint of Kainchi</p>
            <TextReveal as="h3" className="font-display display-md mt-5">
              Neem Karoli Baba
            </TextReveal>
            <Reveal>
              <blockquote className="mt-7 border-l border-bronze-soft/60 pl-5 font-display-italic text-[clamp(1.25rem,2.2vw,1.6rem)] leading-snug text-cream/90">
                “Love everyone, serve everyone, remember God.”
              </blockquote>
              <p className="measure mt-7 text-[1rem] leading-relaxed text-cream/75">
                Maharaj-ji, as his devotees call him, was a devotee of Hanuman
                whose teaching was disarmingly simple. In 1964 he founded the
                ashram at Kainchi, consecrating its Hanuman murti on 15 June,
                beside a stretch of road that folds into two scissor-like
                bends — <em>kainchi</em> in Hindi.
              </p>
              <p className="measure mt-5 text-[1rem] leading-relaxed text-cream/75">
                Ram Dass&apos;s <em>Be Here Now</em> carried his name around the
                world, and seekers from Steve Jobs to Mark Zuckerberg later made
                the journey to this valley. Today it is one of the most loved
                pilgrimages in the Kumaon.
              </p>
            </Reveal>
            <div className="mt-12 md:ml-[18%]">
              <RevealImage
                src={photos.temple.src}
                alt={photos.temple.alt}
                className="aspect-[4/3] w-full"
                sizes="(max-width: 768px) 100vw, 35vw"
                quality={90}
              />
              <Caption text="The Hanuman temple" photo={photos.temple} />
            </div>
          </div>
        </div>

        {/* A darshan day */}
        <div className="mt-20 grid gap-12 md:mt-28 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-6">
            <p className="eyebrow text-bronze-soft">A darshan day from The Barns</p>
            <ol className="mt-8 border-t border-[var(--line-cream)]">
              {day.map((d) => (
                <Reveal
                  as="li"
                  key={d.time}
                  y={16}
                  className="grid grid-cols-[4.5rem_1fr] items-baseline gap-4 border-b border-[var(--line-cream)] py-5"
                >
                  <span className="font-display text-[1.35rem] text-bronze-soft">{d.time}</span>
                  <span className="text-[0.98rem] leading-relaxed text-cream/80">{d.text}</span>
                </Reveal>
              ))}
            </ol>
          </div>

          <div className="md:col-span-5 md:col-start-8">
            <RevealImage
              src="/media/gallery/13.jpg"
              alt="The rooftop terrace at The Barns looking out over the Kumaon hills"
              className="aspect-[3/2] w-full"
              sizes="(max-width: 768px) 100vw, 35vw"
            />
            <Reveal>
              <p className="eyebrow mt-10 text-bronze-soft">Good to know</p>
              <dl className="mt-5 space-y-5">
                {notes.map((n) => (
                  <div key={n.title}>
                    <dt className="font-display text-[1.15rem]">{n.title}</dt>
                    <dd className="mt-1 text-[0.92rem] leading-relaxed text-cream/65">{n.body}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
                <Reserve variant="cream" label="Book your stay" />
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[0.8rem] uppercase tracking-[0.16em] text-bronze-soft link-underline"
                >
                  Plan your darshan on WhatsApp →
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
