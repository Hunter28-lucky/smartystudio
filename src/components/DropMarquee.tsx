import { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const TICKER_ITEMS = [
  'Real stock drop live',
  '10% off with STYLO10',
  'Free delivery code: FREESHIP',
  'Demon Slayer & Dragon Ball figures',
  'Smartwatches & wireless audio',
  'Creator wireless microphones',
  'Dispatch in 24–48 hrs',
];

function StarIcon() {
  return (
    <svg
      className="marquee__star"
      width="10"
      height="10"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M12 1C12.75 7.45 15.65 10.65 22 12C15.65 13.35 12.75 16.55 12 23C11.25 16.55 8.35 13.35 2 12C8.35 10.65 11.25 7.45 12 1Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function DropMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <div
      className={`marquee ${paused ? 'marquee--paused' : ''}`}
      role="region"
      aria-label="Store announcements"
    >
      <div className="marquee__viewport">
        <div className="marquee__track">
          <ul className="marquee__group">
            {TICKER_ITEMS.map((item) => (
              <li key={item} className="marquee__item">
                <span>{item}</span>
                <StarIcon />
              </li>
            ))}
          </ul>
          <ul className="marquee__group" aria-hidden="true">
            {TICKER_ITEMS.map((item) => (
              <li key={`dup-${item}`} className="marquee__item">
                <span>{item}</span>
                <StarIcon />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="button"
        className="marquee__toggle"
        aria-label={paused ? 'Play announcements' : 'Pause announcements'}
        onClick={() => setPaused((prev) => !prev)}
      >
        {paused ? <Play size={12} fill="currentColor" /> : <Pause size={12} fill="currentColor" />}
      </button>
    </div>
  );
}
