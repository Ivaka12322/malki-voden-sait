import { Phone, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section
      id="contact"
      style={{ background: 'var(--cream)', padding: 'clamp(40px, 5vw, 72px) 0 0' }}
    >
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: '1320px' }}>
        {/* Top content — centered */}
        <div className="flex flex-col items-center text-center">          <p
            className="font-jost uppercase reveal"
            style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', color: 'var(--moss)', marginBottom: '12px' }}
          >
            Резервации
          </p>

          <h2
            className="font-cormorant italic reveal"
            style={{ fontSize: 'clamp(40px, 5.5vw, 66px)', fontWeight: 400, color: 'var(--forest)', lineHeight: 0.95, margin: 0 }}
          >
            Готови ли сте<br />за почивка?
          </h2>

          <p
            className="font-jost reveal delay-1"
            style={{ fontSize: '16px', fontWeight: 300, color: 'rgba(30,58,42,0.60)', lineHeight: 1.65, marginTop: '14px', maxWidth: '520px' }}
          >
            Резервирайте директно при нас — без посредници, без скрити такси.
          </p>

          <p
            className="font-jost italic reveal delay-2"
            style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(30,58,42,0.45)', marginTop: '6px' }}
          >
            При резервация на повече от 1 нощувка или в делнични дни — цени по договаряне.
          </p>
        </div>

        {/* Contact cards */}
        <div
          className="flex flex-col sm:flex-row justify-center gap-4 reveal delay-2"
          style={{ maxWidth: '780px', margin: '28px auto 0' }}
        >
          {/* Phone card */}
          <a
            href="tel:+359888456685"
            className="contact-card flex-1 flex flex-col items-center text-center no-underline"
            style={{ background: 'white', border: '1px solid var(--stone)', borderRadius: '4px', padding: '28px 32px', boxShadow: '0 2px 20px rgba(30,58,42,0.07)', textDecoration: 'none' }}
          >
            <Phone size={28} color="var(--moss)" style={{ marginBottom: '10px' }} />
            <p className="font-jost uppercase" style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.20em', color: 'var(--moss)', marginBottom: '8px' }}>
              Обади се
            </p>
            <p className="font-cormorant" style={{ fontSize: '38px', fontWeight: 300, color: 'var(--forest)', letterSpacing: '0.02em', margin: 0, lineHeight: 1.1 }}>
              0888 45 66 85
            </p>
            <span className="font-jost uppercase" style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.12em', color: 'var(--moss)', marginTop: '10px', display: 'inline-block' }}>
              Позвъни сега →
            </span>
          </a>

          {/* Email card */}
          <a
            href="mailto:malkivoden@abv.bg"
            className="contact-card flex-1 flex flex-col items-center text-center no-underline"
            style={{ background: 'white', border: '1px solid var(--stone)', borderRadius: '4px', padding: '28px 32px', boxShadow: '0 2px 20px rgba(30,58,42,0.07)', textDecoration: 'none' }}
          >
            <Mail size={28} color="var(--moss)" style={{ marginBottom: '10px' }} />
            <p className="font-jost uppercase" style={{ fontSize: '10px', fontWeight: 500, letterSpacing: '0.20em', color: 'var(--moss)', marginBottom: '8px' }}>
              Пиши ни
            </p>
            <p className="font-cormorant" style={{ fontSize: '30px', fontWeight: 300, color: 'var(--forest)', margin: 0, lineHeight: 1.1, wordBreak: 'break-all' }}>
              malkivoden@abv.bg
            </p>
            <span className="font-jost uppercase" style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.12em', color: 'var(--moss)', marginTop: '10px', display: 'inline-block' }}>
              Изпрати имейл →
            </span>
          </a>
        </div>
      </div>

      {/* Google Maps embed — full width */}
      <div className="mt-10 reveal delay-3">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3000!2d25.9523678!3d41.6679573!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNDHCsDQwJzA0LjYiTiAyNcKwNTcnMDguNSJF!5e0!3m2!1sbg!2sbg!4v1700000000000!5m2!1sbg!2sbg"
          width="100%"
          height="400"
          style={{ border: 0, display: 'block' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Малки Воден на Google Maps"
        />
      </div>

      {/* Map caption */}
      <div className="flex flex-col items-center gap-2 py-4" style={{ background: 'var(--cream)' }}>
        <div className="flex items-center gap-2">
          <MapPin size={13} color="var(--moss)" />
          <p className="font-jost" style={{ fontSize: '13px', fontWeight: 300, color: 'rgba(30,58,42,0.45)', letterSpacing: '0.06em', margin: 0 }}>
            с. Малки Воден, общ. Маджарово, обл. Хасково · яз. Ивайловград
          </p>
        </div>
        <a
          href="https://maps.app.goo.gl/Wxis3k9hZy2C5VSA7"
          target="_blank"
          rel="noopener noreferrer"
          className="font-jost uppercase"
          style={{ fontSize: '12px', fontWeight: 500, letterSpacing: '0.12em', color: 'var(--moss)', textDecoration: 'none', transition: 'color 180ms ease' }}
          onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--gold)'; }}
          onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--moss)'; }}
        >
          Отвори в Google Maps →
        </a>
      </div>
    </section>
  );
}
