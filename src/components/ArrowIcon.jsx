import { optionalString } from "./prop-validation";

const rotations = { right: 0, down: 90, up: -90, diagonal: -45 };

export default function ArrowIcon({ direction = "right" }) {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"
      style={{ verticalAlign: "-0.15em", flexShrink: 0 }}>
      <path d="M4 12h15m-6-6 6 6-6 6" transform={`rotate(${rotations[direction]} 12 12)`} />
    </svg>
  );
}

ArrowIcon.propTypes = { direction: optionalString };
