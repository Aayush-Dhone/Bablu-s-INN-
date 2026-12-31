export function Logo({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="14" fill="#2B3F37" stroke="#D9A05B" strokeWidth="2" />
      <path
        d="M15 29L32 15L49 29"
        stroke="#D9A05B"
        strokeWidth="3.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="32"
        y="47"
        textAnchor="middle"
        fill="#FAF7F2"
        fontFamily="Georgia, serif"
        fontSize="24"
        fontWeight="700"
      >
        B
      </text>
    </svg>
  );
}
