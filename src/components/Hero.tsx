import { useState, useEffect, useRef } from 'react';
import { ChevronDown } from 'lucide-react';
import RiverMeander from './RiverMeander';

export default function Hero() {
  const [showScroll, setShowScroll] = useState(true);
  const [videoReady, setVideoReady] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const onScroll = () => setShowScroll(window.scrollY < 100);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    video.muted = true;
    video.playsInline = true;

    const startPlayback = () => {
      setVideoReady(true);
      video.play().catch(() => {});
    };

    const handleEnded = () => {
      video.currentTime = 0;
      video.play().catch(() => {});
    };

    const checkBuffered = () => {
      if (video.buffered.length > 0 && video.duration > 0) {
        const bufferedEnd = video.buffered.end(video.buffered.length - 1);
        if (bufferedEnd >= video.duration * 0.5 || bufferedEnd >= 10) {
          startPlayback();
          video.removeEventListener('progress', checkBuffered);
          video.removeEventListener('canplaythrough', startPlayback);
        }
      }
    };

    if (video.readyState >= 4) {
      startPlayback();
    } else {
      video.addEventListener('progress', checkBuffered);
      video.addEventListener('canplaythrough', startPlayback, { once: true });
    }

    video.addEventListener('ended', handleEnded);

    return () => {
      video.removeEventListener('progress', checkBuffered);
      video.removeEventListener('canplaythrough', startPlayback);
      video.removeEventListener('ended', handleEnded);
    };
  }, []);

  const scrollToNext = () => {
    document.querySelector('#za-nas')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      className="relative w-full overflow-hidden hero-video-fade"
      style={{ minHeight: '100vh' }}
    >
      {/* Video background — src on element, not <source>, ensures full playback */}
      <video
        ref={videoRef}
        src="/Hero_Video_Enhaced_fix.mp4"
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full"
        style={{ objectFit: 'cover', zIndex: 0, opacity: videoReady ? 1 : 0, transition: 'opacity 0.6s ease' }}
      />

      {/* Directional overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(105deg, rgba(20,45,30,0.80) 0%, rgba(20,45,30,0.42) 55%, rgba(20,45,30,0.10) 100%)',
          zIndex: 1,
        }}
      />
      {/* Bottom vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to top, rgba(20,45,30,0.55) 0%, transparent 35%)',
          zIndex: 1,
        }}
      />

      {/* Content — lower left */}
      <div
        className="relative flex flex-col justify-end h-full"
        style={{
          zIndex: 2,
          minHeight: '100vh',
          paddingBottom: '80px',
          paddingLeft: 'clamp(24px, 6vw, 80px)',
          paddingRight: '24px',
        }}
      >
        <div style={{ maxWidth: '500px' }}>
          <p
            className="font-jost uppercase text-stone hero-label"
            style={{ fontSize: '11px', fontWeight: 500, letterSpacing: '0.28em', opacity: 0.7, marginBottom: '8px' }}
          >
            Комплекс за гости
          </p>
          <h1
            className="font-cormorant italic text-white hero-title"
            style={{ fontSize: 'clamp(52px, 8vw, 96px)', fontWeight: 400, lineHeight: 0.9, letterSpacing: '-0.02em', margin: 0 }}
          >
            Малки Воден
          </h1>

          <p
            className="font-cormorant text-stone hero-tagline"
            style={{ fontSize: 'clamp(18px, 2.5vw, 24px)', fontWeight: 400, lineHeight: 1.4, marginTop: '12px' }}
          >
            Подарете си празник. Бъдете ни гости.
          </p>

          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-gold inline-block font-jost uppercase tracking-wider hero-cta"
            style={{
              fontSize: '13px',
              fontWeight: 500,
              letterSpacing: '0.14em',
              padding: '13px 30px',
              borderRadius: '2px',
              textDecoration: 'none',
              marginTop: '24px',
              color: 'var(--forest)',
            }}
          >
            Направи резервация →
          </a>
        </div>
      </div>

      <button
        className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-transparent border-0 cursor-pointer bounce-down"
        style={{ zIndex: 2, opacity: showScroll ? 0.65 : 0, transition: 'opacity 400ms ease' }}
        onClick={scrollToNext}
        aria-label="Scroll down"
      >
        <ChevronDown size={28} color="white" />
      </button>
    </section>
  );
}
