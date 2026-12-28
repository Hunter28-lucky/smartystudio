interface BrandMarkProps {
  variant?: 'dark' | 'light';
  size?: 'sm' | 'md' | 'lg';
}

export function BrandMark({ variant = 'dark', size = 'md' }: BrandMarkProps) {
  const fontSize = size === 'sm' ? '20px' : size === 'lg' ? 'clamp(28px, 2.5vw, 38px)' : '24px';
  const starSize = size === 'sm' ? 14 : size === 'lg' ? 24 : 17;

  return (
    <span
      className={`wordmark ${variant === 'light' ? 'wordmark--light' : 'wordmark--dark'}`}
      style={{ fontSize }}
    >
      <span>Smarty Stylo</span>
      <svg
        className="wordmark__star"
        width={starSize}
        height={starSize}
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 1C12.75 7.45 15.65 10.65 22 12C15.65 13.35 12.75 16.55 12 23C11.25 16.55 8.35 13.35 2 12C8.35 10.65 11.25 7.45 12 1Z"
          fill="#FF4A00"
        />
      </svg>
    </span>
  );
}
