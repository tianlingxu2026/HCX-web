type LogoProps = {
  className?: string;
  markClassName?: string;
  inverted?: boolean;
};

export function Logo({ className = "", markClassName = "", inverted = false }: LogoProps) {
  const text = inverted ? "text-white" : "text-charcoal";
  const strokeA = inverted ? "#F7F8FA" : "#1F2937";

  return (
    <span className={`inline-flex items-center gap-1.5 ${text} ${className}`}>
      <span className="text-[15px] font-medium tracking-[0.28em]">HC</span>
      <span className={`relative inline-flex h-[18px] w-[18px] ${markClassName}`} aria-hidden>
        <svg viewBox="0 0 18 18" className="h-full w-full">
          <path
            d="M3.2 3.2 L14.8 14.8"
            stroke={strokeA}
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M14.8 3.2 L3.2 14.8"
            stroke="#2563EB"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      </span>
    </span>
  );
}
