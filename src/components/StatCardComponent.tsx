import React from "react";

type Tone = "neutral" | "positive" | "negative" | "accent";

const toneClasses: Record<Tone, string> = {
    neutral: "text-ink",
    positive: "text-green-500",
    negative: "text-red-500",
    accent: "text-accent",
};

// A single headline number with a label, used in dashboard grids.
const StatCardComponent: React.FC<{
    label: string;
    value: string;
    hint?: string;
    tone?: Tone;
}> = ({ label, value, hint, tone = "neutral" }) => (
    <div className="rounded-3xl bg-surface p-5">
        <p className="text-sm font-medium text-muted">{label}</p>
        <p
            className={`mt-1 break-words text-3xl font-extrabold ${toneClasses[tone]}`}
        >
            {value}
        </p>
        {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
    </div>
);

export default StatCardComponent;
