export default function Monogram({ className = '' }) {
  return (
    <svg
      viewBox="0 0 42 42"
      className={className}
      aria-hidden="true"
      focusable="false"
    >
      <rect x="0.5" y="0.5" width="41" height="41" fill="#0A0B0A" stroke="#303A30" />
      <path
        d="M4 30 L9 12 L14 30 M6.5 23 H11.5"
        fill="none"
        stroke="#B5D96A"
        strokeWidth="2"
        strokeLinecap="square"
      />
      <path
        d="M18 30 V12 L23 21 L28 12 V30"
        fill="none"
        stroke="#F3F4F1"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
      />
      <path
        d="M31 12 V30 M38 12 L32 21 L38 30"
        fill="none"
        stroke="#B5D96A"
        strokeWidth="1.8"
        strokeLinecap="square"
      />
    </svg>
  )
}
