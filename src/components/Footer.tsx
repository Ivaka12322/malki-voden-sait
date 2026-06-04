import { Facebook, Instagram, Phone, Mail, MapPin } from 'lucide-react';

const navLinks = [
  { label: 'За нас', href: '#za-nas' },
  { label: 'Настаняване', href: '#nastanqvane' },
  { label: 'Удобства', href: '#udobstva' },
  { label: 'Контакти', href: '#contact' },
];

export default function Footer() {
  const handleLink = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer style={{ background: 'var(--forest)', padding: '44px 0 0' }}>
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: '1320px' }}>
        {/* Three-column layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* Left — Logo + socials */}
          <div>
            <p
              className="font-cormorant italic"
              style={{ fontSize: '28px', fontWeight: 400, color: 'var(--cream)', lineHeight: 1.1 }}
            >
              Малки Воден
            </p>

            <p
              className="font-jost uppercase"
              style={{ fontSize: '9px', fontWeight: 500, letterSpacing: '0.20em', color: 'rgba(212,201,176,0.60)', marginTop: '4px' }}
            >
              Комплекс за гости
            </p>

            <p
              className="font-jost"
              style={{ fontSize: '14px', fontWeight: 300, color: 'var(--stone)', marginTop: '14px', maxWidth: '240px', lineHeight: 1.60 }}
            >
              Подарете си празник. Бъдете ни гости.
            </p>

            {/* Social icons */}
            <div className="flex items-center gap-3 mt-5">
              <a
                href="https://www.facebook.com/profile.php?id=61570373999403"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="flex items-center justify-center rounded-full"
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid rgba(212,201,176,0.25)',
                  color: 'var(--stone)',
                  transition: 'border-color 200ms ease, color 200ms ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'var(--gold)';
                  el.style.color = 'var(--gold)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'rgba(212,201,176,0.25)';
                  el.style.color = 'var(--stone)';
                }}
              >
                <Facebook size={18} />
              </a>

              <a
                href="https://www.instagram.com/apostol_apostolov1"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex items-center justify-center rounded-full"
                style={{
                  width: '40px',
                  height: '40px',
                  border: '1px solid rgba(212,201,176,0.25)',
                  color: 'var(--stone)',
                  transition: 'border-color 200ms ease, color 200ms ease',
                  textDecoration: 'none',
                }}
                onMouseEnter={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'var(--gold)';
                  el.style.color = 'var(--gold)';
                }}
                onMouseLeave={(e) => {
                  const el = e.currentTarget as HTMLAnchorElement;
                  el.style.borderColor = 'rgba(212,201,176,0.25)';
                  el.style.color = 'var(--stone)';
                }}
              >
                <Instagram size={18} />
              </a>
            </div>
          </div>

          {/* Center — Navigation */}
          <div>
            <p
              className="font-jost uppercase"
              style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.20em', color: 'rgba(212,201,176,0.50)', marginBottom: '18px' }}
            >
              Навигация
            </p>
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); handleLink(link.href); }}
                  className="font-jost no-underline"
                  style={{
                    fontSize: '15px',
                    fontWeight: 300,
                    color: 'var(--stone)',
                    textDecoration: 'none',
                    transition: 'color 180ms ease',
                  }}
                  onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gold)'; }}
                  onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--stone)'; }}
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Right — Contacts */}
          <div>
            <p
              className="font-jost uppercase"
              style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.20em', color: 'rgba(212,201,176,0.50)', marginBottom: '18px' }}
            >
              Контакти
            </p>

            <a
              href="tel:+359888456685"
              className="flex items-center gap-2 no-underline mb-2"
              style={{ textDecoration: 'none' }}
            >
              <Phone size={14} color="var(--moss)" />
              <span className="font-jost" style={{ fontSize: '16px', fontWeight: 400, color: 'var(--cream)' }}>
                0888 45 66 85
              </span>
            </a>

            <a
              href="mailto:malkivoden@abv.bg"
              className="flex items-center gap-2 no-underline mb-4"
              style={{ textDecoration: 'none' }}
            >
              <Mail size={14} color="var(--moss)" />
              <span className="font-jost" style={{ fontSize: '14px', fontWeight: 400, color: 'var(--stone)' }}>
                malkivoden@abv.bg
              </span>
            </a>

            <div className="flex items-start gap-2" style={{ marginTop: '14px' }}>
              <MapPin size={14} color="var(--moss)" style={{ marginTop: '2px', flexShrink: 0 }} />
              <p
                className="font-jost"
                style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(212,201,176,0.70)', lineHeight: 1.65, margin: 0 }}
              >
                с. Малки Воден, общ. Маджарово<br />яз. Ивайловград, обл. Хасково
              </p>
            </div>

            <a
              href="https://maps.app.goo.gl/Wxis3k9hZy2C5VSA7"
              target="_blank"
              rel="noopener noreferrer"
              className="font-jost uppercase"
              style={{
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.12em',
                color: 'var(--moss)',
                textDecoration: 'none',
                display: 'inline-block',
                marginTop: '14px',
                transition: 'color 180ms ease',
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gold)'; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--moss)'; }}
            >
              Виж на картата →
            </a>
          </div>
        </div>
      </div>

      {/* Bottom strip */}
      <div
        className="mt-10"
        style={{ borderTop: '1px solid rgba(212,201,176,0.12)', padding: '22px 0' }}
      >
        <div
          className="mx-auto px-6 md:px-12 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ maxWidth: '1320px' }}
        >
          <p
            className="font-jost"
            style={{ fontSize: '12px', fontWeight: 300, color: 'rgba(212,201,176,0.45)', margin: 0, textAlign: 'center' }}
          >
            © 2026 Комплекс за гости Малки Воден. Всички права запазени.
          </p>
          <p
            className="font-jost"
            style={{ fontSize: '12px', fontWeight: 300, color: 'rgba(212,201,176,0.45)', margin: 0 }}
          >
            
          </p>
        </div>
      </div>
    </footer>
  );
}
