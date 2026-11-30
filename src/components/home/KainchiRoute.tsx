"use client";

import { useEffect, useId, useRef } from "react";
import { gsap, prefersReducedMotion } from "@/lib/gsap";

// Illustrated road from The Barns to Kainchi Dham. The road draws itself as
// the guest scrolls, each stop lights up as the line reaches it, and once the
// way is open a slow procession of dots travels it to the temple.
type Pt = [number, number];
type Label = {
  at: Pt;
  anchor: "start" | "middle" | "end";
  kicker?: string;
  name: string;
  meta?: string;
  size: number;
};
type Layout = {
  viewBox: string;
  route: string;
  firstLeg: string; // road up to Bhowali, to time when that stop lights up
  river: string;
  riverLabel: Pt;
  ridge: string;
  contours: string[];
  start: Pt;
  mid: Pt;
  end: Pt;
  labels: [Label, Label, Label];
  bendsLabel?: Pt;
};

const desktop: Layout = {
  viewBox: "0 0 1200 540",
  route:
    "M150 410 C 230 410 250 340 330 335 S 450 385 520 330 S 560 228 640 225 C 720 222 760 285 830 272 C 905 258 905 205 845 196 C 790 188 800 140 870 138 C 940 136 990 175 1050 168",
  firstLeg:
    "M150 410 C 230 410 250 340 330 335 S 450 385 520 330 S 560 228 640 225",
  river:
    "M1070 0 C 1095 80 1170 120 1165 205 S 1110 330 1150 420 S 1195 490 1200 540",
  riverLabel: [1178, 318],
  ridge:
    "M0 64 L70 46 L120 58 L190 24 L250 52 L320 38 L400 60 L470 30 L540 54 L620 20 L700 48 L760 40 L840 58 L900 28 L980 50 L1040 36 L1120 56 L1200 40",
  contours: [
    "M0 140 C 200 110 380 180 600 140 S 1000 80 1200 120",
    "M0 300 C 180 260 420 330 640 300 S 980 250 1200 290",
    "M0 490 C 240 460 460 530 720 480 S 1020 440 1200 480",
  ],
  start: [150, 410],
  mid: [640, 225],
  end: [1050, 168],
  labels: [
    { at: [150, 466], anchor: "start", kicker: "Your stay", name: "The Barns, Bhimtal", meta: "0 km", size: 24 },
    { at: [640, 196], anchor: "middle", kicker: "11 km", name: "Bhowali", size: 20 },
    { at: [1050, 226], anchor: "middle", kicker: "Darshan", name: "Kainchi Dham", meta: "19 km", size: 26 },
  ],
  bendsLabel: [870, 312],
};

const mobile: Layout = {
  viewBox: "0 0 400 700",
  route:
    "M80 630 C 80 575 210 590 230 540 S 120 470 150 430 S 270 420 270 375 C 270 325 170 320 180 280 C 186 248 305 252 305 215 C 305 178 200 186 205 148 C 208 125 225 118 240 112",
  firstLeg:
    "M80 630 C 80 575 210 590 230 540 S 120 470 150 430 S 270 420 270 375",
  river: "M70 0 C 100 60 160 100 150 170 S 80 270 100 340 S 50 420 30 480",
  riverLabel: [96, 236],
  ridge: "M0 40 L50 26 L90 36 L140 14 L190 32 L240 20 L300 38 L350 18 L400 30",
  contours: [
    "M0 200 C 120 170 260 230 400 190",
    "M0 470 C 140 430 280 500 400 460",
  ],
  start: [80, 630],
  mid: [270, 375],
  end: [240, 112],
  labels: [
    { at: [104, 622], anchor: "start", kicker: "Your stay", name: "The Barns, Bhimtal", meta: "0 km", size: 19 },
    { at: [292, 372], anchor: "start", kicker: "11 km", name: "Bhowali", size: 17 },
    { at: [262, 104], anchor: "start", kicker: "Darshan", name: "Kainchi Dham", meta: "19 km", size: 20 },
  ],
};

function Stop({
  at,
  index,
  children,
}: {
  at: Pt;
  index: number;
  children?: React.ReactNode;
}) {
  return (
    <g className="route-stop is-on" data-stop={index} transform={`translate(${at[0]} ${at[1]})`}>
      {children}
      <circle r="7" fill="var(--espresso)" stroke="var(--bronze-soft)" strokeWidth="1.5" />
      <circle r="2.5" fill="var(--cream)" />
    </g>
  );
}

function LabelText({ l }: { l: Label }) {
  const [x, y] = l.at;
  const kickerY = y - l.size - 6;
  return (
    <g className="route-stop is-on" data-label>
      {l.kicker && (
        <text
          x={x}
          y={kickerY}
          textAnchor={l.anchor}
          fill="var(--bronze-soft)"
          fontSize={11}
          letterSpacing="2.4"
          style={{ textTransform: "uppercase" }}
        >
          {l.kicker}
        </text>
      )}
      <text
        x={x}
        y={y}
        textAnchor={l.anchor}
        fill="var(--cream)"
        fontSize={l.size}
        className="font-display"
      >
        {l.name}
      </text>
      {l.meta && (
        <text
          x={x}
          y={y + 22}
          textAnchor={l.anchor}
          fill="var(--cream)"
          fillOpacity={0.55}
          fontSize={12.5}
          letterSpacing="1.2"
        >
          {l.meta}
        </text>
      )}
    </g>
  );
}

function RouteSvg({ layout, className }: { layout: Layout; className: string }) {
  const id = useId().replace(/:/g, "");
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    const route = svg.querySelector<SVGPathElement>("[data-route]");
    const leg = svg.querySelector<SVGPathElement>("[data-leg]");
    if (!route || !leg) return;
    if (prefersReducedMotion()) return;

    const len = route.getTotalLength();
    const midAt = leg.getTotalLength() / len;
    const stops = Array.from(svg.querySelectorAll<SVGGElement>("[data-stop]"));
    const labels = Array.from(svg.querySelectorAll<SVGGElement>("[data-label]"));
    const pilgrims = svg.querySelector<SVGGElement>("[data-pilgrims]");
    const thresholds = [0.001, midAt, 0.985];

    const ctx = gsap.context(() => {
      gsap.set(route, { strokeDasharray: len, strokeDashoffset: len });
      const update = (p: number) => {
        thresholds.forEach((t, i) => {
          stops[i]?.classList.toggle("is-on", p >= t);
          labels[i]?.classList.toggle("is-on", p >= t);
        });
        pilgrims?.classList.toggle("is-on", p >= 0.985);
      };
      update(0);
      gsap.to(route, {
        strokeDashoffset: 0,
        ease: "none",
        scrollTrigger: {
          trigger: svg,
          start: "top 80%",
          end: "top 22%",
          scrub: 1,
          onUpdate: (self) => update(self.progress),
        },
      });
    }, svg);
    return () => ctx.revert();
  }, []);

  const routeId = `kainchi-road-${id}`;
  const [ex, ey] = layout.end;

  return (
    <svg
      ref={ref}
      viewBox={layout.viewBox}
      className={className}
      role="img"
      aria-label="Map of the 19 km road from The Barns in Bhimtal, through Bhowali, to Kainchi Dham"
      fontFamily="var(--font-hanken), system-ui, sans-serif"
    >
      {/* Ridgeline and contours — the hills, in hairline */}
      <path d={layout.ridge} fill="none" stroke="var(--cream)" strokeOpacity={0.14} strokeWidth={1} />
      {layout.contours.map((d) => (
        <path key={d} d={d} fill="none" stroke="var(--cream)" strokeOpacity={0.06} strokeWidth={1} />
      ))}

      {/* The Shipra, flowing past the ashram */}
      <path d={layout.river} fill="none" stroke="var(--sage)" strokeOpacity={0.7} strokeWidth={1.4} strokeDasharray="1 5" strokeLinecap="round" />
      <text
        x={layout.riverLabel[0]}
        y={layout.riverLabel[1]}
        textAnchor="middle"
        fill="var(--sage)"
        fontSize={13}
        className="font-display-italic"
      >
        Shipra
      </text>

      {/* Road: faint dotted guide, then the line that draws on scroll */}
      <path d={layout.route} fill="none" stroke="var(--cream)" strokeOpacity={0.18} strokeWidth={1} strokeDasharray="2 6" />
      <path id={routeId} data-route d={layout.route} fill="none" stroke="var(--bronze-soft)" strokeWidth={1.6} strokeLinecap="round" />
      <path data-leg d={layout.firstLeg} fill="none" stroke="none" />

      {layout.bendsLabel && (
        <text
          x={layout.bendsLabel[0]}
          y={layout.bendsLabel[1]}
          textAnchor="middle"
          fill="var(--cream)"
          fillOpacity={0.5}
          fontSize={13}
          className="font-display-italic"
        >
          the two “kainchi” bends
        </text>
      )}

      {/* Pilgrims — a slow procession along the road once it is drawn */}
      <g data-pilgrims className="route-stop is-on motion-reduce:hidden">
        {[0, 1, 2, 3, 4].map((i) => (
          <circle key={i} r={i % 2 ? 2.4 : 3.2} fill={i % 2 ? "var(--cream)" : "var(--bronze-soft)"}>
            <animateMotion dur="10s" begin={`${-i * 2}s`} repeatCount="indefinite" rotate="auto">
              <mpath href={`#${routeId}`} />
            </animateMotion>
            <animate
              attributeName="opacity"
              values="0;1;1;0"
              keyTimes="0;0.06;0.9;1"
              dur="10s"
              begin={`${-i * 2}s`}
              repeatCount="indefinite"
            />
          </circle>
        ))}
      </g>

      {/* Stops */}
      <Stop at={layout.start} index={0}>
        {/* A-frame barn */}
        <path d="M-11 -14 v-9 l11 -11 11 11 v9 z M-4 -14 v-7 h8 v7" fill="none" stroke="var(--cream)" strokeOpacity={0.8} strokeWidth={1.1} strokeLinejoin="round" />
      </Stop>
      <Stop at={layout.mid} index={1} />
      <g transform={`translate(${ex} ${ey})`} className="motion-reduce:hidden" aria-hidden>
        <circle r="8" fill="none" stroke="var(--bronze-soft)" strokeWidth={1}>
          <animate attributeName="r" values="8;26" dur="2.8s" repeatCount="indefinite" />
          <animate attributeName="opacity" values="0.7;0" dur="2.8s" repeatCount="indefinite" />
        </circle>
      </g>
      <Stop at={layout.end} index={2}>
        {/* Temple shikhara with flag */}
        <path
          d="M-13 -13 h26 M-10 -13 v-10 h20 v10 M-7 -23 C -7 -33 -2 -40 0 -46 C 2 -40 7 -33 7 -23 M0 -46 v-11 l10 3.5 -10 3.5"
          fill="none"
          stroke="var(--cream)"
          strokeOpacity={0.85}
          strokeWidth={1.1}
          strokeLinejoin="round"
        />
      </Stop>

      {layout.labels.map((l) => (
        <LabelText key={l.name} l={l} />
      ))}
    </svg>
  );
}

export default function KainchiRoute() {
  return (
    <>
      <RouteSvg layout={desktop} className="hidden h-auto w-full md:block" />
      <RouteSvg layout={mobile} className="mx-auto block h-auto w-full max-w-[420px] md:hidden" />
    </>
  );
}
