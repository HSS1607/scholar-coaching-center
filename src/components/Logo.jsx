export default function Logo({ compact = false, light = false }) {
  return (
    <a className={`brand ${light ? 'brand--light' : ''}`} href="#home" aria-label="Scholar Coaching Center home">
      <span className="brand__mark" aria-hidden="true">SC</span>
      {!compact && (
        <span className="brand__copy">
          <span className="brand__name">SCHOLAR</span>
          <span className="brand__sub">COACHING CENTER</span>
        </span>
      )}
    </a>
  );
}
