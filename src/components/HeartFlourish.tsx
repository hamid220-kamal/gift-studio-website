interface HeartFlourishProps {
  className?: string;
}

export function HeartFlourish({
  className = "h-8 w-24 shrink-0 text-burgundy-800/85 sm:h-9 sm:w-28 lg:h-10 lg:w-32",
}: HeartFlourishProps) {
  return (
    <svg
      viewBox="0 0 132 42"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M3 29C22 33 44 30 58 22C47 16 42 9.5 46.5 4.8C49.8 1.4 55.8 2.8 58 9.2C60.2 2.8 66.2 1.4 69.5 4.8C74 9.5 69 16 58 22C75 29 101 29.5 129 19.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
