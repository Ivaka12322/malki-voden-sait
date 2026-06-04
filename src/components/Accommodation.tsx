import AccommodationCard from './AccommodationCard';

const rooms = [
  {
    typeLabel: 'Двойна стая',
    name: 'Двойна стая',
    capacityLabel: '2 души',
    description: 'Самостоятелна баня, климатик, телевизор, изглед към просторната градина.',
    price: 75,
    priceUnit: '/нощ',
    accentColor: 'moss' as const,
  },
  {
    typeLabel: 'Тройна стая',
    name: 'Тройна стая',
    capacityLabel: '3 души',
    description: 'Самостоятелна баня, климатик, телевизор. Удобна за семейства с едно дете.',
    price: 90,
    priceUnit: '/нощ',
    accentColor: 'moss' as const,
  },
  {
    typeLabel: 'Студио',
    name: 'Студио',
    capacityLabel: 'до 3 души',
    description: 'Просторно помещение с кухненски бокс, двойно и единично легло, самостоятелна баня.',
    price: 80,
    priceUnit: '/нощ',
    accentColor: 'moss' as const,
  },
  {
    typeLabel: 'Тристаен апартамент',
    name: 'Тристаен апартамент',
    capacityLabel: 'до 6 души',
    description:
      'Две спални, просторен хол с разтегаем диван, оборудван кухненски бокс, самостоятелна баня. Климатик и телевизор. Идеален за голяма компания.',
    price: 150,
    priceUnit: '/нощ',
    accentColor: 'moss' as const,
    colSpan: true,
  },
  {
    typeLabel: 'Механа / Трапезария',
    name: 'Механа',
    capacityLabel: 'до 36 души',
    description:
      'Самостоятелна сграда с камина, барбекю, кухня, музикална уредба, климатик и телевизор. Идеална за празненства, групи и фирмени събития.',
    price: 75,
    priceUnit: '/ден',
    accentColor: 'earth' as const,
  },
];

export default function Accommodation() {
  return (
    <section
      id="nastanqvane"
      style={{ background: '#FFFFFF', padding: 'clamp(40px, 5vw, 72px) 0 0' }}
    >
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: '1320px' }}>
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-10">          <p
            className="font-jost uppercase reveal"
            style={{
              fontSize: '11px',
              fontWeight: 500,
              letterSpacing: '0.22em',
              color: 'var(--moss)',
              marginBottom: '12px',
            }}
          >
            Настаняване
          </p>

          <h2
            className="font-cormorant italic reveal"
            style={{
              fontSize: 'clamp(38px, 5vw, 64px)',
              fontWeight: 400,
              color: 'var(--forest)',
              margin: 0,
            }}
          >
            Намери своя кът
          </h2>

          <p
            className="font-jost reveal delay-1"
            style={{
              fontSize: '16px',
              fontWeight: 300,
              color: 'rgba(30,58,42,0.55)',
              marginTop: '14px',
              maxWidth: '480px',
              lineHeight: 1.65,
            }}
          >
            Всяко помещение разполага с тераса, климатик и телевизор.
            Цените са за цялото помещение на вечер.
          </p>
        </div>

        {/* Cards grid */}
        <div
          className="grid gap-5"
          style={{
            gridTemplateColumns: 'repeat(3, 1fr)',
          }}
        >
          {rooms.map((room, i) => (
            <div
              key={room.name}
              className={room.colSpan ? 'lg:col-span-2' : ''}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <AccommodationCard {...room} />
            </div>
          ))}
        </div>

        {/* Mobile note */}
        <style>{`
          @media (max-width: 1023px) {
            #nastanqvane .grid {
              grid-template-columns: repeat(2, 1fr) !important;
            }
          }
          @media (max-width: 640px) {
            #nastanqvane .grid {
              grid-template-columns: 1fr !important;
            }
          }
        `}</style>
      </div>

      {/* Wave divider — forest fill on white background, transitions into Amenities */}
      <div style={{ lineHeight: 0, marginTop: '32px' }}>
        <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ display: 'block', width: '100%' }}>
          <path d="M0 48 L0 28 Q180 4 360 28 Q540 48 720 28 Q900 4 1080 28 Q1260 48 1440 28 L1440 48 Z" fill="#1E3A2A" />
        </svg>
      </div>
    </section>
  );
}
