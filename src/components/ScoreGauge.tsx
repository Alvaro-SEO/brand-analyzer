"use client";

interface Props {
  value: number;
  label: string;
  size?: "sm" | "lg";
}

function getColor(value: number): string {
  if (value >= 75) return "#ffffff";
  if (value >= 50) return "#999999";
  return "#555555";
}

export function ScoreGauge({ value, label, size = "sm" }: Props) {
  const radius = size === "lg" ? 58 : 38;
  const stroke = size === "lg" ? 3 : 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;
  const svgSize = (radius + stroke) * 2;
  const color = getColor(value);

  return (
    <div className="flex flex-col items-center gap-3">
      <svg width={svgSize} height={svgSize} className="-rotate-90">
        <circle
          cx={radius + stroke}
          cy={radius + stroke}
          r={radius}
          fill="none"
          stroke="#ffffff10"
          strokeWidth={stroke}
        />
        <circle
          cx={radius + stroke}
          cy={radius + stroke}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={stroke}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-out"
        />
        <text
          x={radius + stroke}
          y={radius + stroke}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#ffffff"
          className="rotate-90"
          style={{
            fontSize: size === "lg" ? "1.75rem" : "1rem",
            fontWeight: 700,
            transformOrigin: "center",
          }}
        >
          {value}
        </text>
      </svg>
      <span className={`uppercase tracking-[0.15em] text-white/40 ${size === "lg" ? "text-xs" : "text-[10px]"}`}>
        {label}
      </span>
    </div>
  );
}
