// Own mark: a rounded square holding a play triangle and two signal arcs. Abstract, no animal.
export function Mark({ size = 34 }) {
  return (
    <svg className="bz-mark" width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <rect x="1.5" y="1.5" width="37" height="37" rx="10" fill="none" stroke="currentColor" strokeWidth="2.4" />
      <path d="M15 12.5v15l12-7.5-12-7.5Z" fill="currentColor" />
      <path d="M29.5 10.5a13 13 0 0 1 0 19" fill="none" stroke="#C9B6FF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export default function Wordmark() {
  return (
    <span className="bz-word">
      <Mark />
      <span className="bz-word-text">BunnyStream<b> TV</b></span>
    </span>
  );
}
