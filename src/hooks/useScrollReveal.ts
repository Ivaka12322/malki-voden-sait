import { useEffect } from 'react';

export function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.12 }
    );

    const observe = () => {
      document.querySelectorAll('.reveal, .reveal-fast, .reveal-opacity').forEach((el) => {
        observer.observe(el);
      });
    };

    observe();
    // Re-query shortly after to catch any elements that mounted async
    const t = setTimeout(observe, 200);

    return () => {
      clearTimeout(t);
      observer.disconnect();
    };
  }, []);
}
