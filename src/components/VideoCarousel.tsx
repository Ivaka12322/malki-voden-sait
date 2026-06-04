import { useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause } from 'lucide-react';

const videos = [
  { src: '/Video_of_hotel_1.mp4', label: 'Изглед 1' },
  { src: '/Video_of_hotel_2.mp4', label: 'Изглед 2' },
  { src: '/Video_of_hotel_3.mp4', label: 'Изглед 3' },
];

export default function VideoCarousel() {
  const [current, setCurrent] = useState(0);
  const [playing, setPlaying] = useState<number | null>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);

  const goTo = (index: number) => {
    const next = Math.max(0, Math.min(videos.length - 1, index));
    // Pause current playing video if navigating away
    if (playing !== null && playing !== next) {
      videoRefs.current[playing]?.pause();
      setPlaying(null);
    }
    setCurrent(next);
  };

  const togglePlay = useCallback((i: number) => {
    if (i !== current) {
      goTo(i);
      return;
    }
    const video = videoRefs.current[i];
    if (!video) return;

    if (playing === i) {
      video.pause();
      setPlaying(null);
    } else {
      // Pause any other playing video
      if (playing !== null) {
        videoRefs.current[playing]?.pause();
      }
      video.muted = true;
      video.play().catch(() => {});
      setPlaying(i);
    }
  }, [current, playing]);

  const handleVideoEnd = (i: number) => {
    setPlaying(null);
    const video = videoRefs.current[i];
    if (video) video.currentTime = 0;
  };

  const slideOffset = current * 80;

  return (
    <div className="relative w-full select-none">
      {/* Overflow container */}
      <div className="relative overflow-hidden" style={{ width: '100%' }}>
        {/* Track */}
        <div
          className="flex"
          style={{
            transform: `translateX(-${slideOffset}%)`,
            transition: 'transform 480ms cubic-bezier(0.4, 0, 0.2, 1)',
            willChange: 'transform',
          }}
        >
          {videos.map((video, i) => {
            const isActive = i === current;
            const isPlaying = playing === i;

            return (
              <div
                key={video.src}
                className="relative flex-shrink-0"
                style={{
                  width: '76%',
                  marginRight: '4%',
                  aspectRatio: '9 / 16',
                  borderRadius: '10px',
                  overflow: 'hidden',
                  background: '#0d1f14',
                  boxShadow: isActive
                    ? '0 0 0 2.5px var(--gold), 0 20px 48px rgba(30,58,42,0.35)'
                    : '0 0 0 1.5px var(--stone), 0 6px 20px rgba(30,58,42,0.15)',
                  transform: isActive ? 'scale(1)' : 'scale(0.94)',
                  opacity: isActive ? 1 : 0.52,
                  transition: [
                    'box-shadow 480ms cubic-bezier(0.4, 0, 0.2, 1)',
                    'transform 480ms cubic-bezier(0.4, 0, 0.2, 1)',
                    'opacity 480ms cubic-bezier(0.4, 0, 0.2, 1)',
                  ].join(', '),
                }}
              >
                <video
                  ref={(el) => { videoRefs.current[i] = el; }}
                  src={video.src}
                  preload="metadata"
                  muted
                  playsInline
                  onEnded={() => handleVideoEnd(i)}
                  className="w-full h-full"
                  style={{ objectFit: 'cover', display: 'block' }}
                />

                {/* Overlay — dims when not playing */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: isPlaying ? 'transparent' : 'rgba(10,28,18,0.28)',
                    transition: 'background 300ms ease',
                    pointerEvents: 'none',
                  }}
                />

                {/* Play / Pause button */}
                <button
                  className="absolute inset-0 w-full h-full flex items-center justify-center bg-transparent border-0 cursor-pointer"
                  onClick={() => togglePlay(i)}
                  aria-label={isPlaying ? `Паузирай ${video.label}` : `Пусни ${video.label}`}
                >
                  <span
                    className="flex items-center justify-center rounded-full"
                    style={{
                      width: '58px',
                      height: '58px',
                      background: isPlaying ? 'rgba(201,169,110,0.75)' : 'rgba(201,169,110,0.90)',
                      backdropFilter: 'blur(6px)',
                      opacity: isPlaying ? 0 : 1,
                      transform: isPlaying ? 'scale(0.7)' : 'scale(1)',
                      transition: 'opacity 250ms ease, transform 250ms ease, background 200ms ease',
                    }}
                    onMouseEnter={(e) => {
                      if (!isPlaying) (e.currentTarget as HTMLElement).style.transform = 'scale(1.12)';
                    }}
                    onMouseLeave={(e) => {
                      if (!isPlaying) (e.currentTarget as HTMLElement).style.transform = 'scale(1)';
                    }}
                  >
                    {isPlaying
                      ? <Pause size={20} fill="var(--forest)" color="var(--forest)" />
                      : <Play size={20} fill="var(--forest)" color="var(--forest)" style={{ marginLeft: '3px' }} />
                    }
                  </span>
                </button>

                {/* Pause button visible while playing — bottom corner */}
                {isPlaying && (
                  <button
                    className="absolute bottom-4 right-4 flex items-center justify-center rounded-full border-0 cursor-pointer"
                    style={{
                      width: '36px',
                      height: '36px',
                      background: 'rgba(201,169,110,0.85)',
                      backdropFilter: 'blur(4px)',
                      transition: 'transform 200ms ease',
                    }}
                    onClick={() => togglePlay(i)}
                    aria-label="Паузирай"
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1.1)'; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.transform = 'scale(1)'; }}
                  >
                    <Pause size={14} fill="var(--forest)" color="var(--forest)" />
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Left arrow */}
      <button
        className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-white border-0 cursor-pointer"
        style={{
          left: '-18px',
          width: '40px',
          height: '40px',
          boxShadow: '0 2px 12px rgba(30,58,42,0.15)',
          opacity: current === 0 ? 0 : 1,
          pointerEvents: current === 0 ? 'none' : 'auto',
          transition: 'opacity 200ms ease, background 200ms ease',
          zIndex: 3,
        }}
        onClick={() => goTo(current - 1)}
        aria-label="Предишно видео"
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--gold)'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'white'; }}
      >
        <ChevronLeft size={16} color="var(--forest)" />
      </button>

      {/* Right arrow */}
      <button
        className="absolute top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-white border-0 cursor-pointer"
        style={{
          right: '-18px',
          width: '40px',
          height: '40px',
          boxShadow: '0 2px 12px rgba(30,58,42,0.15)',
          opacity: current === videos.length - 1 ? 0 : 1,
          pointerEvents: current === videos.length - 1 ? 'none' : 'auto',
          transition: 'opacity 200ms ease, background 200ms ease',
          zIndex: 3,
        }}
        onClick={() => goTo(current + 1)}
        aria-label="Следващо видео"
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'var(--gold)'; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = 'white'; }}
      >
        <ChevronRight size={16} color="var(--forest)" />
      </button>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 mt-4">
        {videos.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            aria-label={`Слайд ${i + 1}`}
            className="border-0 cursor-pointer p-0"
            style={{
              height: '6px',
              width: i === current ? '20px' : '6px',
              borderRadius: '3px',
              background: i === current ? 'var(--forest)' : 'var(--stone)',
              transition: 'width 300ms ease, background 300ms ease',
            }}
          />
        ))}
      </div>

      <p
        className="font-jost text-center mt-2"
        style={{ fontSize: '12px', fontWeight: 300, color: 'var(--stone)', letterSpacing: '0.06em' }}
      >
        Видеа от комплекса — заснети на място
      </p>
    </div>
  );
}
