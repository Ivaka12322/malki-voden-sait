import { Users } from 'lucide-react';

interface AccommodationCardProps {
  typeLabel: string;
  name: string;
  capacityLabel: string;
  description: string;
  price: number;
  priceUnit: string;
  accentColor: 'moss' | 'earth';
  colSpan?: boolean;
}

export default function AccommodationCard({
  typeLabel,
  name,
  capacityLabel,
  description,
  price,
  priceUnit,
  accentColor,
  colSpan = false,
}: AccommodationCardProps) {
  const accent = accentColor === 'moss' ? 'var(--moss)' : 'var(--earth)';

  return (
    <div
      className={`accommodation-card reveal-fast ${colSpan ? 'lg:col-span-2' : ''}`}
      style={{
        borderRadius: '0 0 4px 4px',
        boxShadow: '0 2px 16px rgba(30,58,42,0.08)',
        background: 'var(--cream)',
        overflow: 'hidden',
      }}
    >
      {/* Top color band */}
      <div style={{ height: '5px', background: accent }} />

      {/* Card body */}
      <div style={{ padding: '26px 28px 28px' }}>
        {/* Capacity */}
        <div className="flex items-center gap-2 mb-1">
          <Users size={14} color={accent} />
          <span
            className="font-jost"
            style={{ fontSize: '13px', fontWeight: 400, color: accent }}
          >
            {capacityLabel}
          </span>
        </div>

        {/* Type label */}
        <p
          className="font-jost uppercase"
          style={{
            fontSize: '10px',
            fontWeight: 500,
            letterSpacing: '0.20em',
            color: accent,
            marginBottom: '6px',
          }}
        >
          {typeLabel}
        </p>

        {/* Room name */}
        <h3
          className="font-cormorant italic"
          style={{
            fontSize: '34px',
            fontWeight: 400,
            color: 'var(--forest)',
            margin: 0,
            lineHeight: 1.1,
          }}
        >
          {name}
        </h3>

        {/* Description */}
        <p
          className="font-jost"
          style={{
            fontSize: '14px',
            fontWeight: 300,
            lineHeight: 1.65,
            color: 'rgba(30,58,42,0.65)',
            marginTop: '10px',
          }}
        >
          {description}
        </p>

        {/* Divider */}
        <hr style={{ border: 'none', borderTop: '1px solid var(--stone)', margin: '20px 0' }} />

        {/* Price row */}
        <div className="flex items-end justify-between gap-4">
          <div className="flex items-baseline gap-1">
            <span
              className="font-cormorant"
              style={{ fontSize: '48px', fontWeight: 300, color: 'var(--forest)', lineHeight: 1 }}
            >
              {price}
            </span>
            <span
              className="font-jost"
              style={{ fontSize: '15px', fontWeight: 300, color: 'rgba(30,58,42,0.5)' }}
            >
              лв.
            </span>
            <span
              className="font-jost"
              style={{ fontSize: '12px', fontWeight: 300, color: 'rgba(30,58,42,0.4)' }}
            >
              {priceUnit}
            </span>
          </div>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="font-jost uppercase inline-block no-underline"
            style={{
              fontSize: '12px',
              fontWeight: 500,
              letterSpacing: '0.12em',
              padding: '9px 18px',
              borderRadius: '2px',
              border: `1px solid ${accent}`,
              color: accent,
              background: 'transparent',
              whiteSpace: 'nowrap',
              transition: 'background 220ms ease, color 220ms ease',
            }}
            onMouseEnter={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = accent;
              el.style.color = 'white';
            }}
            onMouseLeave={(e) => {
              const el = e.currentTarget as HTMLAnchorElement;
              el.style.background = 'transparent';
              el.style.color = accent;
            }}
          >
            Резервирай →
          </a>
        </div>
      </div>
    </div>
  );
}
