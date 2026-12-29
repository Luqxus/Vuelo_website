type Props = { screen: string; alt: string; className?: string };

// A screenshot in an iPhone 18 Pro. The drawing is in the phone's own points: a 402 × 874 screen in a 17 point frame.
export default function IPhone({ screen, alt, className = "" }: Props) {
  return (
    <div className={`iphone ${className}`}>
      <svg viewBox="0 0 442 908" aria-hidden="true">
        <g fill="#55565c">
          <rect x="0" y="160" width="8" height="34" rx="2" />
          <rect x="0" y="221" width="8" height="64" rx="2" />
          <rect x="0" y="300" width="8" height="64" rx="2" />
          <rect x="434" y="262" width="8" height="101" rx="2" />
        </g>
        <rect x="3" width="436" height="908" rx="80" fill="#74757c" />
        <rect x="5" y="2" width="432" height="904" rx="78" fill="#2f3034" />
        <rect x="9" y="6" width="424" height="896" rx="74" fill="#000" />
      </svg>
      <img className="shot" src={`/screens/${screen}.webp`} alt={alt} width="640" height="1391" />
      <i className="island" />
    </div>
  );
}
