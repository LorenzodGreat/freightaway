import { Link } from 'react-router';

export function LogoMark({ size = 44 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 44 44" aria-hidden="true" focusable="false">
      <rect width="44" height="44" rx="12" fill="#1F5BFF" />
      <path d="M14 20l8-8 8 8" stroke="#FF8A2B" strokeWidth="2.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M9 27c4 0 4-3 6.5-3s3 3 6.5 3 4-3 6.5-3 3 3 6.5 3" stroke="#FFFFFF" strokeWidth="2.6" fill="none" strokeLinecap="round" />
      <path d="M9 33c4 0 4-3 6.5-3s3 3 6.5 3 4-3 6.5-3 3 3 6.5 3" stroke="#FFFFFF" strokeOpacity="0.5" strokeWidth="2.6" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Brand() {
  return (
    <Link to="/" className="brand" aria-label="Freightaway home">
      <LogoMark />
      <span className="brand-text" aria-hidden="true">
        <span className="brand-name">Freightaway</span>
        <span className="brand-tag">Shipping, delivered with certainty</span>
      </span>
    </Link>
  );
}
