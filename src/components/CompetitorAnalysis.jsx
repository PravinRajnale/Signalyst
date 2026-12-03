import React, { useMemo, useState } from "react";


const SERIES = [

  { key: "brand", name: "Category Overall", color: "#7a9a01" },

  { key: "peerA", name: "Heated Tobacco", color: "#0b4fc2" },

  { key: "peerB", name: "Nicotine Pouches", color: "#6fa3e8" },

  { key: "peerC", name: "E-Vapour", color: "#8c8c8c" },

];


const DEFAULT_LENSES = [
  { label: "Nicotine vs Combustion Misconceptions", brand: -66, peerA: -58, peerB: -72, peerC: -70 },
  { label: "EU Tax & Regulation Debate", brand: -54, peerA: -52, peerB: -62, peerC: -55 },
  { label: "National Bans & Restrictions", brand: -59, peerA: -55, peerB: -70, peerC: -68 },
  { label: "Trust in Industry Science", brand: -62, peerA: -60, peerB: -64, peerC: -70 },
  { label: "Youth Access Concerns", brand: -74, peerA: -62, peerB: -84, peerC: -86 },
  { label: "Unanswered Search Questions", brand: -32, peerA: -30, peerB: -34, peerC: -38 },
  { label: "Employee Voice & Transformation", brand: 5, peerA: null, peerB: null, peerC: null },
  { label: "Device & Consumer Care", brand: 2, peerA: 10, peerB: null, peerC: -5 },
  { label: "Expert & Leadership Voice", brand: 18, peerA: null, peerB: null, peerC: null },
  { label: "Illicit Trade & Counterfeits", brand: -63, peerA: -60, peerB: -70, peerC: -62 },
  { label: "Platform Fit & Content Fatigue", brand: -44, peerA: -40, peerB: -45, peerC: -48 },
  { label: "Device Waste & Sustainability", brand: -45, peerA: -38, peerB: -50, peerC: -75 },
];

const LEADS = [

  {

    title: "Where Heated Tobacco Is Less Exposed",

    tone: "text-lime-800",

    items: [


      ["Youth Access", "-62, versus -84 for pouches and -86 for e-vapour."],
      ["Device & Consumer Care", "The only segment above zero (+10)."],
      ["Misconceptions", "Less negative (-58), though 'heated is the same as smoking' persists."]
    ],

  },

  {

    title: "Where Pouches & E-vapour Are Most Exposed",

    tone: "text-blue-700",

    items: [
      ["Nicotine pouches", "National Bans (-70, driven by France) and Illicit Trade (-70)."],
      ["E-vapour", "Device Waste (-75, disposable litter) and Youth Access (-86)."],
      ["All segments", "Trust in Industry Science stays deeply negative (-60 to -70)."]
    ],

  },

];

// Chart geometry

const W = 1200;

const H = 560;

const M = { top: 30, right: 20, bottom: 90, left: 64 };

const Y_MIN = -100;

const Y_MAX = 40;

const TICKS = [40, 20, 0, -20, -40, -60, -80, -100];

// Split a label into up to 3 short lines for the x axis

function wrapLabel(text, max = 14) {

  const words = text.split(" ");

  const lines = [];

  let line = "";

  words.forEach((w) => {

    if ((line + " " + w).trim().length > max && line) {

      lines.push(line);

      line = w;

    } else {

      line = (line + " " + w).trim();

    }

  });

  if (line) lines.push(line);

  return lines;

}

export default function CompetitorAnalysis({

  lenses = DEFAULT_LENSES,

  title = "Segment Comparison: Net Sentiment by Lens",

  subtitle = "Net sentiment = % positive − % negative. Above zero = more praise than complaints. Segments without a bar have too few mentions for that lens.",


}) {

  const [hidden, setHidden] = useState({});

  const [hover, setHover] = useState(null); // { lensIdx, key }

  const visible = SERIES.filter((s) => !hidden[s.key]);

  const innerW = W - M.left - M.right;

  const innerH = H - M.top - M.bottom;

  const y = (v) => M.top + ((Y_MAX - v) / (Y_MAX - Y_MIN)) * innerH;

  const zeroY = y(0);

  const groupW = innerW / lenses.length;

  const groupPad = groupW * 0.12;

  const barW = (groupW - groupPad * 2) / Math.max(visible.length, 1);

  const hoverInfo = useMemo(() => {

    if (!hover) return null;

    const lens = lenses[hover.lensIdx];

    const s = SERIES.find((x) => x.key === hover.key);

    return { lens: lens.label, name: s.name, value: lens[hover.key], color: s.color };

  }, [hover, lenses]);

  const fmt = (v) => (v > 0 ? `+${v}` : `${v}`);

  return (
    <section className="font-sans text-slate-800">

      <div className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-5 sm:p-8">
        <h2 className="text-[22px] font-semibold text-slate-900">{title}</h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-500">{subtitle}</p>

        {/* Legend (click to toggle a series) */}
        <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">

          {SERIES.map((s) => {

            const off = hidden[s.key];

            return (
              <button

                key={s.key}

                type="button"

                onClick={() => setHidden((h) => ({ ...h, [s.key]: !h[s.key] }))}

                aria-pressed={!off}

                className={`flex items-center gap-2 text-sm rounded px-1 transition focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${off ? "opacity-40" : "opacity-100"

                  }`}
              >
                <span className="inline-block h-3 w-10 rounded-sm" style={{ backgroundColor: s.color }} />

                {s.name}
              </button>

            );

          })}
        </div>

        <div className="mt-2 h-6 text-center text-xs sm:text-sm text-slate-600" aria-live="polite">

          {hoverInfo ? (
            <>
              <span className="font-medium">{hoverInfo.lens}</span> ·{" "}
              <span style={{ color: hoverInfo.color }} className="font-semibold">

                {hoverInfo.name}: {fmt(hoverInfo.value)}
              </span>
            </>

          ) : (
            <span className="text-slate-400">Hover a bar for details · click the legend to hide a series</span>

          )}
        </div>

        <div className="mt-2 overflow-x-auto">
          <svg

            viewBox={`0 0 ${W} ${H}`}

            className="w-full min-w-[820px] h-auto"

            role="img"

            aria-label="Grouped bar chart of net sentiment for the brand and three peers across twelve lenses"
          >

            <text

              transform={`translate(16 ${M.top + innerH / 2}) rotate(-90)`}

              textAnchor="middle"

              className="fill-slate-500"

              fontSize="13"
            >

              Net sentiment (% pos − % neg)
            </text>

            {TICKS.map((t) => (
              <g key={t}>
                <line

                  x1={M.left}

                  x2={W - M.right}

                  y1={y(t)}

                  y2={y(t)}

                  stroke={t === 0 ? "#475569" : "#e2e8f0"}

                  strokeWidth={t === 0 ? 1.5 : 1}

                />
                <text x={M.left - 10} y={y(t) + 4} textAnchor="end" fontSize="12" className="fill-slate-500">

                  {t}
                </text>
              </g>

            ))}


            {lenses.map((lens, i) => {

              const gx = M.left + i * groupW + groupPad;

              return (
                <g key={lens.label}>

                  {visible.map((s, j) => {

                    const v = lens[s.key];

                    const top = v >= 0 ? y(v) : zeroY;

                    const h = Math.max(Math.abs(y(v) - zeroY), v === 0 ? 0 : 1);

                    const isBrand = s.key === "brand";

                    const dim =

                      hover && !(hover.lensIdx === i && hover.key === s.key) ? 0.75 : 1;

                    return (
                      <g key={s.key}>
                        <rect

                          x={gx + j * barW}

                          y={top}

                          width={barW - 1}

                          height={h}

                          fill={s.color}

                          opacity={dim}

                          rx="1.5"

                          tabIndex={0}

                          aria-label={`${lens.label}, ${s.name}: ${fmt(v)}`}

                          onMouseEnter={() => setHover({ lensIdx: i, key: s.key })}

                          onMouseLeave={() => setHover(null)}

                          onFocus={() => setHover({ lensIdx: i, key: s.key })}

                          onBlur={() => setHover(null)}

                          className="outline-none transition-opacity"

                        />

                        {isBrand && (
                          <text

                            x={gx + j * barW + barW / 2}

                            y={v >= 0 ? top - 6 : top + h + 14}

                            textAnchor="middle"

                            fontSize="12"

                            fontWeight="600"

                            className="fill-slate-700"
                          >

                            {fmt(v)}
                          </text>

                        )}
                      </g>

                    );

                  })}

                  {wrapLabel(lens.label).map((ln, k) => (
                    <text

                      key={k}

                      x={M.left + i * groupW + groupW / 2}

                      y={H - M.bottom + 28 + k * 15}

                      textAnchor="middle"

                      fontSize="12"

                      className="fill-slate-600"
                    >

                      {ln}
                    </text>

                  ))}
                </g>

              );

            })}

            <line x1={M.left} x2={W - M.right} y1={H - M.bottom + 8} y2={H - M.bottom + 8} stroke="#334155" strokeWidth="1.5" />
          </svg>
        </div>
      </div>

      <div className="mt-5 grid gap-5 md:grid-cols-2">

        {LEADS.map((card) => (
          <div key={card.title} className="rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 p-5 sm:p-6">
            <h3 className={`text-lg font-semibold ${card.tone}`}>{card.title}</h3>
            <ul className="mt-3 space-y-2.5 text-sm leading-relaxed list-disc pl-5 marker:text-slate-400">

              {card.items.map(([head, body]) => (
                <li key={head}>
                  <span className="font-semibold text-slate-900">{head}:</span> {body}
                </li>

              ))}
            </ul>
          </div>

        ))}
      </div>

      {/* {footer && <p className="mt-8 text-center text-xl sm:text-2xl italic text-slate-700">{footer}</p>} */}
    </section>

  );

}
