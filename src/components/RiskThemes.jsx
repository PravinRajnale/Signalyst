import React from "react";
const TONES = {
    red: "bg-[#B5121B]",
    orange: "bg-[#D9731A]",
    amber: "bg-[#B8860B]",
};
const themes = [
    {
        tag: "High · Rising",
        tone: "red",
        title: "Youth Access Concerns",
        points: [
            "Mentions doubled from about 12 a week in September to 25 a week in November. 75% are negative, the most negative lens in the scan.",
            "A news report on pouch use in schools, reshared on 3 Nov, drew 3,100+ shares and is still being quoted in UK and French threads.",
            "Any content that looks like lifestyle marketing draws youth-appeal accusations, even when it is aimed at adults.",
        ],
    },
    {
        tag: "High · Sustained",
        tone: "red",
        title: "Nicotine vs Combustion Misconceptions",
        points: [
            "The largest lens: 322 mentions (14%), steady at about 25 a week across the period.",
            "Replies to science posts conflate nicotine with smoke and tar, while others treat pouches as harmless. The confusion runs both ways.",
        ],
    },
    {
        tag: "High · Episodic",
        tone: "red",
        title: "EU Tax & Regulation Debate",
        points: [
            "278 mentions, peaking around EU Council discussions on the tax directive.",
            "Consumer reaction is about price. In policy media, criticism of industry lobbying is the most shared angle.",
        ],
    },
    {
        tag: "Medium · New",
        tone: "orange",
        title: "Illicit Trade & Counterfeits",
        points: [
            "Counterfeit and grey-market mentions rose sharply in the final four weeks, mostly in France and Poland.",
            "Consumers who unknowingly buy fakes blame the category, not the seller.",
        ],
    },
    {
        tag: "Medium · Episodic",
        tone: "orange",
        title: "National Bans & Restrictions",
        points: [
            "France's oral nicotine ban, Poland's flavour restrictions and the UK rules debate each spike when national decisions are in the news.",
            "'Is it legal here?' is a top question, and cross-border buying talk follows each new restriction.",
        ],
    },
    {
        tag: "Structural",
        tone: "amber",
        title: "Trust in Industry Science",
        points: [
            "The common thread behind other lenses: 41% of mentions say 'industry-funded means biased'.",
            "Posts linking to independent, peer-reviewed sources draw about 40% fewer negative replies.",
        ],
    },
];
function ThemeCard({ tag, tone, title, points }) {
    return (
        <article className="flex flex-col overflow-hidden rounded-md border border-gray-200 bg-white shadow-sm">
            {/* Severity Tag */}
            <div
                className={`${TONES[tone]} px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-white`}
            >
                {tag}
            </div>
            {/* Theme Content */}
            <div className="flex-1 px-4 pb-5 pt-4">
                <h3 className="mb-3 text-sm font-semibold text-gray-900">
                    {title}
                </h3>
                <ul className="space-y-2.5">
                    {points.map((p, i) => (
                        <li
                            key={i}
                            className="flex gap-2 text-[13px] leading-[1.55] text-gray-600"
                        >
                            <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-gray-500" />
                            <span>{p}</span>
                        </li>
                    ))}
                </ul>
            </div>
        </article>
    );
}
export default function RiskThemes() {
    return (
        <section className="w-full rounded-lg bg-gray-50 p-4 sm:p-6">
            {/* Section Heading */}
            <h2 className="text-[22px] font-semibold text-gray-900">
                Six risk themes, ranked by severity and momentum
            </h2>
            {/* Description */}
            <p className="mt-1 text-[13px] leading-[1.55] text-gray-500">
                Severity reflects volume, negativity, reach and how directly the brand
                is at fault. Momentum reflects the direction of weekly volume in the
                final four weeks of the period.
            </p>
            {/* Theme Cards */}
            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
                {themes.map((t) => (
                    <ThemeCard key={t.title} {...t} />
                ))}
            </div>
            {/* Strength Banner */}
            <div className="mt-5 flex flex-wrap items-center gap-3 rounded-md bg-lime-50 px-4 py-3 text-[13px] leading-[1.55] text-gray-700">
                <span className="rounded bg-green-800 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Strength
                </span>
                <span>
                    <strong className="font-semibold">
                        Strengths to amplify:
                    </strong>{" "}
                    Employee Voice & Transformation . Device & Consumer Care . Expert & Leadership Voice  → see Recommendations
                </span>
            </div>
        </section>
    );
}