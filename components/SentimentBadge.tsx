interface SentimentBadgeProps {
  sentiment: "positive" | "mixed" | "negative";
  score: number;
}

const config = {
  positive: { label: "Positive", color: "#2ecc71", bg: "rgba(46,204,113,0.1)" },
  mixed: { label: "Mixed", color: "#ff9f43", bg: "rgba(255,159,67,0.1)" },
  negative: { label: "Negative", color: "#e84057", bg: "rgba(232,64,87,0.1)" },
};

export default function SentimentBadge({ sentiment, score }: SentimentBadgeProps) {
  const c = config[sentiment];
  return (
    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border"
         style={{ borderColor: c.color, backgroundColor: c.bg }}>
      <span style={{ color: c.color }} className="font-semibold text-sm tracking-wide uppercase">{c.label}</span>
      <span className="text-[#6b6b8a] text-xs">·</span>
      <span style={{ color: c.color }} className="font-mono text-sm font-medium">{score}/100</span>
    </div>
  );
}