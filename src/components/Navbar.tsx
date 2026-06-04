import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import RiverMeander from './RiverMeander';

const navLinks = [
  { label: 'За нас', href: '#za-nas' },
  { label: 'Настаняване', href: '#nastanqvane' },
  { label: 'Удобства', href: '#udobstva' },
  { label: 'Контакти', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const handleLinkClick = (href: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-400"
        style={{
          height: '72px',
          background: scrolled
            ? 'rgba(30, 58, 42, 0.96)'
            : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(212, 201, 176, 0.15)' : 'none',
          transition: 'background 400ms ease, backdrop-filter 400ms ease, border-bottom 400ms ease',
        }}
      >
        <div className="h-full flex items-center justify-between px-6 md:px-12" style={{ maxWidth: '1320px', margin: '0 auto' }}>
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-2 no-underline"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          >
            <RiverMeander size={36} color="white" className="opacity-80" />
            <div className="flex flex-col leading-none">
              <span
                className="font-cormorant italic text-white"
                style={{ fontSize: '22px', fontWeight: 400, lineHeight: 1.1 }}
              >
                Малки Воден
              </span>
              <span
                className="font-jost text-stone uppercase tracking-widest"
                style={{ fontSize: '9px', fontWeight: 500, letterSpacing: '0.2em', marginTop: '2px', opacity: 0.7 }}
              >
                Комплекс за гости
              </span>
            </div>
          </a>

          {/* Center links — desktop */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="nav-link"
                onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Right CTA */}
          <div className="flex items-center gap-4">
            <a
              href="#contact"
              onClick={(e) => { e.preventDefault(); handleLinkClick('#contact'); }}
              className="hidden md:inline-flex font-jost uppercase tracking-wider border transition-all duration-280"
              style={{
                fontSize: '12px',
                fontWeight: 500,
                letterSpacing: '0.14em',
                padding: '10px 24px',
                borderRadius: '2px',
                borderColor: 'var(--gold)',
                color: 'var(--gold)',
                background: 'transparent',
                textDecoration: 'none',
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'var(--gold)';
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--forest)';
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLAnchorElement).style.background = 'transparent';
                (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gold)';
              }}
            >
              Резервирай
            </a>

            {/* Hamburger */}
            <button
              className="md:hidden text-white p-2"
              onClick={() => setMenuOpen(true)}
              aria-label="Отвори меню"
            >
              <Menu size={24} />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className="fixed inset-0 z-50 flex flex-col mobile-menu"
        style={{
          background: 'var(--forest)',
          opacity: menuOpen ? 1 : 0,
          visibility: menuOpen ? 'visible' : 'hidden',
          pointerEvents: menuOpen ? 'auto' : 'none',
        }}
      >
        <button
          className="absolute top-5 right-6 text-stone p-2"
          onClick={() => setMenuOpen(false)}
          aria-label="Затвори меню"
        >
          <X size={28} />
        </button>
        <div className="flex flex-col justify-center h-full px-10 gap-8">
          {navLinks.map((link, i) => (
            <a
              key={link.href}
              href={link.href}
              className="font-cormorant italic text-cream no-underline"
              style={{
                fontSize: '48px',
                fontWeight: 400,
                opacity: menuOpen ? 1 : 0,
                transform: menuOpen ? 'translateY(0)' : 'translateY(16px)',
                transition: `opacity 300ms ease ${i * 60}ms, transform 300ms ease ${i * 60}ms`,
              }}
              onClick={(e) => { e.preventDefault(); handleLinkClick(link.href); }}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="font-jost uppercase tracking-wider text-gold no-underline"
            style={{ fontSize: '14px', fontWeight: 500, letterSpacing: '0.14em', marginTop: '12px' }}
            onClick={(e) => { e.preventDefault(); handleLinkClick('#contact'); }}
          >
            Резервирай →
          </a>
        </div>
      </div>
    </>
  );
}
