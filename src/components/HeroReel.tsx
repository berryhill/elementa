'use client';

import { useEffect, useState } from 'react';
import { copy, heroSlides, type Locale } from '@/content/festival';

export default function HeroReel({ lang }: { lang: Locale }) {
  const [index, setIndex] = useState(0);
  const t = copy[lang];

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mq.matches) return;
    let timer: ReturnType<typeof setInterval> | null = setInterval(() => {
      setIndex(prev => (prev + 1) % heroSlides.length);
    }, 4800);
    const onChange = () => {
      if (mq.matches && timer) {
        clearInterval(timer);
        timer = null;
      } else if (!mq.matches && !timer) {
        timer = setInterval(() => {
          setIndex(prev => (prev + 1) % heroSlides.length);
        }, 4800);
      }
    };
    mq.addEventListener('change', onChange);
    return () => {
      if (timer) clearInterval(timer);
      mq.removeEventListener('change', onChange);
    };
  }, []);

  return (
    <>
      {heroSlides.map((slide, i) => (
        <img
          key={slide.src}
          className={`reel-layer${i === index ? ' on' : ''}`}
          src={slide.src}
          alt=""
          aria-hidden="true"
          fetchPriority={i === 0 ? 'high' : 'low'}
          decoding={i === 0 ? 'sync' : 'async'}
        />
      ))}
      <div className="m-hero-veil" aria-hidden="true" />
      <div className="m-reel-idx" role="group" aria-label={t.reelNavLabel}>
        {heroSlides.map((slide, i) => (
          <button
            key={slide.src}
            type="button"
            className={i === index ? 'on' : undefined}
            style={i === index ? { borderBottomColor: slide.accent } : undefined}
            aria-label={slide.label[lang]}
            aria-pressed={i === index}
            onClick={() => setIndex(i)}
          >
            {String(i + 1).padStart(2, '0')}
          </button>
        ))}
      </div>
    </>
  );
}
