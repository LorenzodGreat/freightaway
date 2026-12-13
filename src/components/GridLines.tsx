/** The faint navigation-chart grid used behind the dark page bands. */
export function GridLines({ className = 'band-grid', arc = true }: { className?: string; arc?: boolean }) {
  return (
    <svg className={className} viewBox="0 0 1440 420" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 140 H1440 M0 300 H1440" stroke="#16295A" strokeWidth="1" />
      <path d="M240 0 V420 M480 0 V420 M720 0 V420 M960 0 V420 M1200 0 V420" stroke="#16295A" strokeWidth="1" />
      {arc && (
        <path className="arc" d="M1010 330 Q 1160 150 1370 250" fill="none" stroke="#FF8A2B" strokeWidth="2" strokeDasharray="7 7" opacity="0.8" />
      )}
    </svg>
  );
}
