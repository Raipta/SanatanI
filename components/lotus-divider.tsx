export function LotusDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`kalash-divider ${className}`} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold/60" />
      <svg
        width="28"
        height="20"
        viewBox="0 0 28 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M14 18C14 18 3 15 3 8C3 4 6.5 2 9 4C10.5 5.3 11.5 8 14 8C16.5 8 17.5 5.3 19 4C21.5 2 25 4 25 8C25 15 14 18 14 18Z"
          stroke="currentColor"
          strokeWidth="1.2"
        />
        <path d="M14 8V18" stroke="currentColor" strokeWidth="1" opacity="0.5" />
      </svg>
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold/60" />
    </div>
  );
}
