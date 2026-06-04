import {
  Waves,
  Flame,
  Wind,
  Coffee,
  Utensils,
  Eye,
  Trees,
  Beef,
  Tv,
  ParkingCircle,
  Home,
  Thermometer,
  Fish,
  Bird,
  Mountain,
  Landmark,
  Footprints,
  Layers,
} from 'lucide-react';

const amenities = [
  { label: 'Открит басейн', Icon: Waves },
  { label: 'Просторна градина', Icon: Trees },
  { label: 'Камина', Icon: Flame },
  { label: 'Барбекю', Icon: Beef },
  { label: 'Климатик', Icon: Wind },
  { label: 'Кабелна телевизия', Icon: Tv },
  { label: 'Кафе машина', Icon: Coffee },
  { label: 'Охраняем паркинг', Icon: ParkingCircle },
  { label: 'Трапезария', Icon: Utensils },
  { label: 'Тераса от всяка стая', Icon: Home },
  { label: 'Изглед към язовира', Icon: Eye },
  { label: 'Отопление', Icon: Thermometer },
];

const activities = [
  { label: 'Риболов на язовир Ивайловград', Icon: Fish, distance: 'на крачки' },
  { label: 'Защитена зона Маджарово (лешояди)', Icon: Bird, distance: '6.5 км' },
  { label: 'Кован Кая — природна забележителност', Icon: Mountain, distance: '6.5 км' },
  { label: 'Глухите камъни', Icon: Layers, distance: '7 км' },
  { label: 'Тракийска скална гробница', Icon: Landmark, distance: '7 км' },
  { label: 'Пешеходни маршрути в Родопите', Icon: Footprints, distance: 'наоколо' },
];

const suitableFor = [
  'Семейна почивка',
  'Риболов',
  'Туризъм',
  'Тиймбилдинг',
  'Групови празненства',
  'Групи до 36 души',
];

export default function Amenities() {
  return (
    <section
      id="udobstva"
      style={{ background: 'var(--forest)', padding: 'clamp(40px, 5vw, 64px) 0' }}
    >
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: '1320px' }}>
        {/* Two columns */}
        <div
          className="flex flex-col lg:flex-row gap-12 lg:gap-0 items-start justify-center"
        >
          {/* Left — Amenities */}
          <div
            className="flex-1"
            style={{ paddingRight: '0' }}
          >
            <p
              className="font-jost uppercase reveal-opacity"
              style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', color: 'var(--gold)', marginBottom: '16px' }}
            >
              Удобства
            </p>

            <h2
              className="font-cormorant italic reveal"
              style={{ fontSize: 'clamp(34px, 4vw, 52px)', fontWeight: 400, color: 'var(--cream)', lineHeight: 1.05, margin: 0 }}
            >
              Всичко, от<br />което се нуждаете
            </h2>

            <div
              className="grid gap-y-4 gap-x-4 reveal delay-1"
              style={{ gridTemplateColumns: 'repeat(3, 1fr)', marginTop: '28px' }}
            >
              {amenities.map(({ label, Icon }, i) => (
                <div
                  key={label}
                  className="flex items-center gap-2 reveal-opacity group cursor-default"
                  style={{ transitionDelay: `${i * 40}ms` }}
                >
                  <Icon
                    size={18}
                    style={{ color: 'var(--moss)', transition: 'color 180ms ease', flexShrink: 0 }}
                    className="group-hover:text-gold"
                  />
                  <span
                    className="font-jost"
                    style={{ fontSize: '14px', fontWeight: 400, color: 'var(--stone)', transition: 'color 180ms ease', lineHeight: 1.3 }}
                  >
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Vertical divider */}
          <div
            className="hidden lg:block"
            style={{
              width: '1px',
              background: 'rgba(212,201,176,0.20)',
              margin: '0 56px',
              alignSelf: 'stretch',
            }}
          />

          {/* Right — Activities */}
          <div className="flex-1">
            <p
              className="font-jost uppercase reveal-opacity"
              style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', color: 'var(--gold)', marginBottom: '16px' }}
            >
              Наоколо
            </p>

            <h2
              className="font-cormorant italic reveal"
              style={{ fontSize: 'clamp(34px, 4vw, 52px)', fontWeight: 400, color: 'var(--cream)', lineHeight: 1.05, margin: 0 }}
            >
              Природа без<br />граници
            </h2>

            <div
              className="flex flex-col reveal delay-1"
              style={{ marginTop: '28px', gap: '0' }}
            >
              {activities.map(({ label, Icon, distance }, i) => (
                <div
                  key={label}
                  className="flex items-center justify-between reveal-opacity"
                  style={{
                    borderBottom: '1px solid rgba(212,201,176,0.12)',
                    paddingBottom: '14px',
                    marginBottom: '14px',
                    transitionDelay: `${i * 40}ms`,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <Icon size={18} style={{ color: 'var(--moss)', flexShrink: 0 }} />
                    <span className="font-jost" style={{ fontSize: '14px', fontWeight: 400, color: 'var(--stone)' }}>
                      {label}
                    </span>
                  </div>
                  <span
                    className="font-jost uppercase"
                    style={{
                      fontSize: '10px',
                      fontWeight: 500,
                      letterSpacing: '0.10em',
                      background: 'rgba(74,124,95,0.30)',
                      color: 'var(--moss)',
                      padding: '3px 10px',
                      borderRadius: '2px',
                      whiteSpace: 'nowrap',
                      marginLeft: '12px',
                    }}
                  >
                    {distance}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Suitable for strip */}
      <div
        className="reveal"
        style={{
          background: 'rgba(255,255,255,0.06)',
          marginTop: '48px',
          padding: '20px 0',
        }}
      >
        <div className="mx-auto px-6 md:px-12 flex flex-col items-center gap-4" style={{ maxWidth: '1320px' }}>
          <p
            className="font-jost uppercase"
            style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.2em', color: 'rgba(212,201,176,0.50)' }}
          >
            Подходящ за:
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {suitableFor.map((label) => (
              <span
                key={label}
                className="font-jost"
                style={{
                  fontSize: '13px',
                  fontWeight: 400,
                  color: 'var(--stone)',
                  border: '1px solid rgba(212,201,176,0.25)',
                  padding: '7px 18px',
                  borderRadius: '2px',
                }}
              >
                {label}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
