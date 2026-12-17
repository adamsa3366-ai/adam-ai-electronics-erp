import { Link } from '@tanstack/react-router';

export default function Brand({ to = '/', reverse = false, stacked = false }) {
  return (
    <Link to={to} className={`aai-brand${reverse ? ' aai-brand-reverse' : ''}${stacked ? ' aai-brand-stacked' : ''}`}
      aria-label="Adam AI Electronics">
      <img src={reverse ? '/brand/mark-reverse.png' : '/brand/mark-color.png'} alt="" width="44" height="44" />
      <span dir="ltr"><strong>Adam AI</strong>{' '}<span>Electronics</span></span>
    </Link>
  );
}
