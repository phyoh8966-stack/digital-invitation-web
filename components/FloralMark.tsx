export function FloralMark({ className = "" }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M60 12c8 13 8 22 0 29-8-7-8-16 0-29Zm0 97c-8-13-8-22 0-29 8 7 8 16 0 29ZM12 60c13-8 22-8 29 0-7 8-16 8-29 0Zm97 0c-13 8-22 8-29 0 7-8 16-8 29 0ZM26 26c15 2 22 8 22 18-10 0-16-7-22-18Zm68 68c-15-2-22-8-22-18 10 0 16 7 22 18Zm0-68C79 28 72 34 72 44c10 0 16-7 22-18ZM26 94c15-2 22-8 22-18-10 0-16 7-22 18Z"
        stroke="currentColor"
        strokeWidth="1.15"
      />
      <circle cx="60" cy="60" r="13" stroke="currentColor" strokeWidth="1.15" />
      <circle cx="60" cy="60" r="3" fill="currentColor" />
      <circle cx="60" cy="12" r="2" fill="currentColor" />
      <circle cx="60" cy="108" r="2" fill="currentColor" />
      <circle cx="12" cy="60" r="2" fill="currentColor" />
      <circle cx="108" cy="60" r="2" fill="currentColor" />
    </svg>
  );
}
