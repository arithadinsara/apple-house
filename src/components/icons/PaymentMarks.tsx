export function VisaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 16" className={className} aria-hidden="true">
      <text x="0" y="13" fill="currentColor" fontFamily="Arial, Helvetica, sans-serif" fontSize="14" fontWeight="700" fontStyle="italic">
        VISA
      </text>
    </svg>
  );
}

export function MastercardMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 22" className={className} aria-hidden="true">
      <circle cx="13" cy="11" r="8" fill="#eb001b" />
      <circle cx="23" cy="11" r="8" fill="#f79e1b" />
      <path d="M18 5.4a8 8 0 0 1 0 11.2 8 8 0 0 1 0-11.2z" fill="#ff5f00" />
    </svg>
  );
}

export function AmexMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 16" className={className} aria-hidden="true">
      <text x="0" y="13" fill="currentColor" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" fontWeight="700">
        AMEX
      </text>
    </svg>
  );
}

export function RakutenPayMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 132 22" className={className} aria-hidden="true">
      <text x="0" y="16" fill="#BF0000" fontFamily="Arial, Helvetica, sans-serif" fontSize="16" fontWeight="700">
        Rakuten Pay
      </text>
    </svg>
  );
}

export function PayPalMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 22" className={className} aria-hidden="true">
      <text x="0" y="16" fill="currentColor" fontFamily="Arial, Helvetica, sans-serif" fontSize="16" fontWeight="700">
        PayPal
      </text>
    </svg>
  );
}
