import VideoCarousel from './VideoCarousel';

export default function About() {
  return (
    <section
      id="za-nas"
      style={{ background: 'var(--cream)', padding: 'clamp(40px, 5vw, 72px) 0' }}
    >
      <div className="mx-auto px-6 md:px-12" style={{ maxWidth: '1320px' }}>
        <div className="flex flex-col lg:flex-row gap-10 lg:gap-16 items-center">

          {/* Left column — Text */}
          <div className="flex-1 lg:w-[58%]">
            <p
              className="font-jost uppercase reveal"
              style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.22em', color: 'var(--moss)', marginBottom: '14px' }}
            >
              За нас
            </p>

            <h2
              className="font-cormorant italic reveal"
              style={{ fontSize: 'clamp(36px, 4.5vw, 56px)', fontWeight: 400, lineHeight: 1.02, color: 'var(--forest)', margin: 0 }}
            >
              Едно място,<br />далеч от бързането
            </h2>

            <p
              className="font-jost reveal delay-1"
              style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(30,58,42,0.78)', marginTop: '18px', maxWidth: '520px' }}
            >
              Комплекс за гости „Малки Воден" е разположен на брега на язовир Ивайловград,
              в живописното село Малки Воден, община Маджарово. Сред вековни дъбове и тихи
              води, комплексът предлага 36 места за настаняване в уютни стаи, студиа и
              просторни семейни къщи.
            </p>

            <p
              className="font-jost reveal delay-2"
              style={{ fontSize: '15px', fontWeight: 300, lineHeight: 1.75, color: 'rgba(30,58,42,0.78)', marginTop: '12px', maxWidth: '520px' }}
            >
              Независимо дали търсите семейна почивка, риболов, разходки в природата или
              незабравимо тиймбилдинг събитие — тук ще намерите своя кът. Разполагаме с
              просторна градина, открит басейн, трапезария с камина и барбекю, подходящи
              за групи от 6 до 36 души.
            </p>

            <div className="flex items-center gap-3 reveal delay-3" style={{ marginTop: '20px' }}>
              <span style={{ color: 'var(--gold)', fontSize: '16px', letterSpacing: '2px' }}>★★★★★</span>
              <span className="font-jost" style={{ fontSize: '13px', fontWeight: 400, color: 'rgba(30,58,42,0.6)' }}>
                5/5 - от отзиви във Facebook
              </span>
            </div>
          </div>

          {/* Right column — Video carousel */}
          <div className="w-full lg:w-[38%] reveal delay-2" style={{ paddingTop: '4px', position: 'relative' }}>
            <VideoCarousel />
          </div>
        </div>
      </div>
    </section>
  );
}
