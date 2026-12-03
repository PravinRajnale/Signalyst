import React from "react";
/* =====================  TOP HALF: ACTION COLUMNS  ===================== */
const columns = [
    {
        heading: "Campaigns & Content",
        cards: [
            {
                tag: "Amplify",
                title:
                    "Shift science explainers from corporate handles to named scientists and R&D leaders",
                signal:
                    "Signal: Expert posts draw about 8x the engagement of corporate-handle posts",
                owner: "Corporate Comms",
                priority: "High",
            },
            {
                tag: "Fix",
                title:
                    "Run a recurring 'Fact vs Myth' series on nicotine vs combustion, linking to independent sources",
                signal:
                    "Signal: Misconceptions are the largest lens (322 mentions, 14%); linking to independent sources cuts negative replies by about 40%",
                owner: "Scientific Comms",
                priority: "High",
            },
        ],
    },
    {
        heading: "Pre-Crisis Risk & Foresight",
        cards: [
            {
                tag: "Fix",
                title:
                    "Youth-access protocol: rapid, adult-only responses and visible support for age-verification enforcement",
                signal:
                    "Signal: Youth Access is HIGH · RISING; mentions doubled since September",
                owner: "Corporate Affairs",
                priority: "High",
            },
            {
                tag: "Fix",
                title:
                    "Monitor counterfeit and grey-market listings and report them to platforms and authorities",
                signal:
                    "Signal: Illicit Trade is MEDIUM · NEW, concentrated in France and Poland",
                owner: "Illicit Trade Prevention",
                priority: "High",
            },
        ],
    },
    {
        heading: "Web & Digital UX",
        cards: [
            {
                tag: "Fix",
                title:
                    "Answer the top search questions with short, sourced Q&A pages and question-led clips",
                signal:
                    "Signal: 196 unanswered questions; official answers rarely reach the first page",
                owner: "Digital",
                priority: "Medium",
            },
            {
                tag: "Fix",
                title:
                    "Publish a country-by-country 'what's allowed where' travel guide for adult consumers",
                signal: "Signal: Travel legality questions grew after France's ban",
                owner: "Digital / Legal",
                priority: "Medium",
            },
            {
                tag: "Fix",
                title: "Cut warranty-claim waits and show replacement status in the app",
                signal:
                    "Signal: Warranty waits of more than a week drive one-star reviews",
                owner: "Consumer Care",
                priority: "Medium",
            },
        ],
    },
    {
        heading: "Policy & Cross-Market Narrative",
        cards: [
            {
                tag: "Watch",
                title:
                    "Market briefing packs for Poland, France and the UK, tracking local debate before hearings",
                signal:
                    "Signal: National Bans & Restrictions are episodic and peak around each country's decisions",
                owner: "Corporate Affairs",
                priority: "Medium",
            },
            {
                tag: "Watch",
                title:
                    "Prepare verified, fact-based talking points on the tax directive ahead of each Council discussion",
                signal:
                    "Signal: Tax coverage peaks around Council meetings and focuses on price",
                owner: "Policy / Fiscal Affairs",
                priority: "Medium",
            },
        ],
    },
];
const TAG_STYLES = {
    Amplify: "bg-green-700",
    Fix: "bg-red-700",
    Watch: "bg-orange-600",
};
const PRIORITY_STYLES = {
    High: "bg-slate-700 text-white",
    Medium: "bg-slate-700 text-white",
    Low: "bg-slate-500 text-white",
};
function ActionCard({ tag, title, signal, owner, priority }) {
    return (
        <article className="rounded-md bg-white px-4 py-3.5 shadow-sm ring-1 ring-black/5">
            <span
                className={`inline-block rounded px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white ${TAG_STYLES[tag]}`}
            >
                {tag}
            </span>
            <h4 className="mt-2 text-[15px] font-semibold leading-snug text-gray-900">
                {title}
            </h4>
            <p className="mt-1.5 text-xs leading-relaxed text-gray-900">{signal}</p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
                    {owner}
                </span>
                <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${PRIORITY_STYLES[priority]}`}
                >
                    {priority}
                </span>
            </div>
        </article>
    );
}
function ActionColumn({ heading, cards }) {
    return (
        <div>
            <h3 className="mb-3 text-base font-bold text-slate-800">{heading}</h3>
            <div className="space-y-3">
                {cards.map((c) => (
                    <ActionCard key={c.title} {...c} />
                ))}
            </div>
        </div>
    );
}
/* =====================  BOTTOM HALF: NEXT 60 DAYS  ===================== */
const weeklyMentions = [10, 11, 11, 12, 12, 13, 14, 14, 15, 18, 22, 25, 25];
const weekLabels = {
    0: "1 Sep",
    2: "15 Sep",
    4: "29 Sep",
    6: "13 Oct",
    8: "27 Oct",
    10: "10 Nov",
    12: "24 Nov",
};
const watchList = [
    {
        when: "Dec 2026",
        topic: "EU tax directive talks continue:",
        text: "Expect price-rise coverage spikes around Council meetings. Prepare verified talking points before each one.",
    },
    {
        when: "Dec – Jan",
        topic: "Signals on the Tobacco Products Directive revision:",
        text: "Any leak or statement on timing will drive policy-media coverage across all five markets.",
    },
    {
        when: "Late Dec – Jan",
        topic: "New Year resolutions and 'Dry January':",
        text: "'How do I quit or switch?' searches spike, especially in the UK. This is the window to close the unanswered search gap.",
    },
    {
        when: "Late Dec",
        topic: "Holiday travel:",
        text: "Questions about carrying pouches or devices into France and other markets will rise.",
    },
    {
        when: "Ongoing",
        topic: "Grey-market and counterfeit listings:",
        text: "Activity is growing after France's ban. Watch marketplaces and messaging-app channels.",
    },
    {
        when: "Early Jan",
        topic: "Back to school:",
        text: "Youth-access stories from schools tend to resurface when term restarts.",
    },
];
const monitoring = [
    {
        title: "Real-time alerts",
        text: "Youth access, misconception and illicit-trade topics. Alert when a lens's weekly negative share passes 75% or a single post passes 1,000 shares, with a separate alert when health authorities, MEPs or journalists join a thread.",
    },
    {
        title: "Market & segment benchmark",
        text: "A weekly net-sentiment view by market (UK, Poland, France, Germany, Italy) and by segment (heated tobacco, pouches, e-vapour), so leadership can see where the narrative is improving.",
    },
    {
        title: "Social & employee listening",
        text: "Track engagement, not just volume, by platform. Flag when employees or named experts join a topic, which marks a shift from corporate messaging to credible voices.",
    },
];
function MentionsChart() {
    // Plot area: x 40–510, y 20–260 inside a 520 × 300 viewBox
    const left = 40;
    const top = 20;
    const plotW = 470;
    const plotH = 240;
    const max = 30;
    const slot = plotW / weeklyMentions.length;
    const barW = 24;
    const lastFour = weeklyMentions.length - 4;
    const yFor = (v) => top + plotH - (v / max) * plotH;
    const xFor = (i) => left + slot * i + (slot - barW) / 2;
    const videoIdx = lastFour; // week of 3 Nov
    return (
        <svg
            viewBox="0 0 520 300"
            className="h-auto w-full"
            role="img"
            aria-label="Youth Access Concerns mentions per week, rising from about 10 in early September to 25 in the week of 24 November"
        >
            {[0, 5, 10, 15, 20, 25, 30].map((t) => (
                <g key={t}>
                    <line
                        x1={left}
                        x2={left + plotW}
                        y1={yFor(t)}
                        y2={yFor(t)}
                        className={t === 0 ? "stroke-gray-700" : "stroke-gray-100"}
                    />
                    <text
                        x={left - 8}
                        y={yFor(t) + 3}
                        textAnchor="end"
                        className="fill-gray-400 text-[9px]"
                    >
                        {t}
                    </text>
                </g>
            ))}
            {weeklyMentions.map((v, i) => {
                const recent = i >= lastFour;
                return (
                    <g key={i}>
                        <rect
                            x={xFor(i)}
                            y={yFor(v)}
                            width={barW}
                            height={yFor(0) - yFor(v)}
                            className={recent ? "fill-blue-700" : "fill-blue-200"}
                        />
                        {recent && (
                            <text
                                x={xFor(i) + barW / 2}
                                y={yFor(v) - 5}
                                textAnchor="middle"
                                className="fill-blue-900 text-[10px] font-semibold"
                            >
                                {v}
                            </text>
                        )}
                        {weekLabels[i] && (
                            <text
                                x={xFor(i) + barW / 2}
                                y={yFor(0) + 16}
                                textAnchor="middle"
                                className="fill-gray-500 text-[9px]"
                            >
                                {weekLabels[i]}
                            </text>
                        )}
                    </g>
                );
            })}
            <text
                x={225}
                y={58}
                textAnchor="middle"
                className="fill-gray-500 text-[9px]"
            >
                News report reshared 3 Nov
            </text>
            <line
                x1={262}
                y1={64}
                x2={xFor(videoIdx) + 4}
                y2={yFor(weeklyMentions[videoIdx]) - 4}
                className="stroke-gray-400"
            />
        </svg>
    );
}
function WatchSection() {
    return (
        <section className="mt-8 rounded-lg bg-gray-50 p-5 sm:p-6">
            <h2 className="text-xl font-bold text-gray-900">
                The next 60 days: what to watch{" "}
                <span className="ml-1 text-xs font-normal text-gray-500">
                    Dec 2026 – Jan 2027
                </span>
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                <figure className="rounded-md bg-white p-5 shadow-sm ring-1 ring-black/5">
                    <figcaption className="mb-2 text-xs italic text-gray-500">
                        Youth Access Concerns: mentions per week
                    </figcaption>
                    <MentionsChart />
                    <p className="mt-2 text-xs text-gray-500">
                        Mentions doubled from about 12 a week in September to 25 a week in
                        November. The jump follows a widely shared news report on pouch use
                        in schools (3 Nov).
                    </p>
                </figure>
                <ul className="space-y-3 rounded-md bg-white p-5 shadow-sm ring-1 ring-black/5">
                    {watchList.map((w) => (
                        <li
                            key={w.topic}
                            className="flex gap-2 text-sm leading-relaxed text-gray-600"
                        >
                            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gray-500" />
                            <span>
                                <strong className="font-semibold text-gray-900">
                                    {w.when} · {w.topic}
                                </strong>{" "}
                                {w.text}
                            </span>
                        </li>
                    ))}
                </ul>
            </div>
            <h3 className="mb-3 mt-6 text-base font-bold italic text-gray-900">
                Recommended monitoring set-up
            </h3>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {monitoring.map((m) => (
                    <article
                        key={m.title}
                        className="overflow-hidden rounded-md bg-white shadow-sm ring-1 ring-black/5"
                    >
                        <div className="bg-teal-700 px-4 py-2 text-sm font-bold italic text-white">
                            {m.title}
                        </div>
                        <p className="px-4 py-3 text-sm leading-relaxed text-gray-600">
                            {m.text}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}
export default function Recommendations() {
    return (
        <section className="w-full">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
                {columns.map((col) => (
                    <ActionColumn key={col.heading} {...col} />
                ))}
            </div>
            
            <WatchSection />
        </section>
    );
}