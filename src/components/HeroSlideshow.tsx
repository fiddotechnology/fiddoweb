import { useState, useEffect } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
  {
    id: 1,
    image: '/images/c11.png',
    badge: 'Cyber Security',
    title: 'Protect your digital assets',
    description: 'Comprehensive security solutions to protect your business from threats. Enterprise-grade monitoring and 24/7 operations.',
    ctaText: 'Explore security',
    ctaLink: '/services/cyber-security',
  },
  {
    id: 2,
    image: '/images/c22.png',
    badge: 'System Development',
    title: 'Custom software for your business',
    description: 'Custom enterprise software solutions tailored to your business needs. Built for scale and reliability.',
    ctaText: 'Learn more',
    ctaLink: '/services/system-development',
  },
  {
    id: 3,
    image: '/images/c33.png',
    badge: 'Mobile App Development',
    title: 'Apps for iOS and Android',
    description: 'Native and cross-platform mobile applications that connect you with your customers everywhere.',
    ctaText: 'View services',
    ctaLink: '/services/mobile-apps',
  },
];

const HeroSlideshow = () => {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % slides.length), 5500);
    return () => clearInterval(t);
  }, [autoplay]);

  const go = (index: number) => {
    setCurrent(index);
    setAutoplay(false);
    setTimeout(() => setAutoplay(true), 8000);
  };

  const slide = slides[current];

  return (
    <section className="relative w-full overflow-hidden bg-[#031538]" aria-label="Hero carousel">
      {/* Height: compact hero */}
      <div className="relative h-[320px] sm:h-[360px] md:h-[400px] lg:h-[440px] xl:h-[480px]">
        {/* Slide layers */}
        {slides.map((s, i) => (
          <div
            key={s.id}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              i === current ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${s.image}')`,
                filter: 'brightness(0.55) saturate(1.1)',
              }}
            />
            <div
              className="absolute inset-0"
              style={{
                background: 'linear-gradient(110deg, rgba(3,21,56,0.94) 0%, rgba(3,21,56,0.8) 35%, rgba(3,21,56,0.35) 65%, transparent 100%)',
              }}
            />
            {/* Subtle pattern overlay */}
            <div
              className="absolute inset-0 opacity-[0.05]"
              style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='48' height='48' viewBox='0 0 48 48' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 24h48M24 0v48' stroke='%2306b6d4' stroke-width='0.5' fill='none'/%3E%3C/svg%3E")`,
                backgroundSize: '48px 48px',
              }}
            />
            {/* Soft cyan glow overlay */}
            <div
              className="absolute inset-0 opacity-90"
              style={{
                background: 'radial-gradient(ellipse 80% 60% at 30% 30%, rgba(6, 182, 212, 0.12), transparent 50%)',
              }}
            />
            {/* Vignette for depth */}
            <div className="absolute inset-0 overlay-vignette opacity-60" />
          </div>
        ))}

        {/* Top-edge gradient overlay */}
        <div
          className="absolute inset-0 z-10 pointer-events-none"
                  style={{
            background: 'linear-gradient(180deg, rgba(3,21,56,0.4) 0%, transparent 25%)',
          }}
        />

        {/* Content */}
        <div className="relative z-20 h-full flex items-center">
          <div className="container mx-auto px-4 sm:px-6 md:px-8 lg:px-10 max-w-6xl">
            <div className="max-w-xl md:max-w-2xl">
              <span className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-3 py-1 text-[10px] sm:text-xs font-semibold uppercase tracking-widest text-[#06b6d4] mb-2 sm:mb-3">
                {slide.badge}
                    </span>
              <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-white leading-tight tracking-tight mb-2 sm:mb-3">
                {slide.title}
              </h1>
              <p className="text-sm sm:text-base text-white/90 leading-relaxed mb-4 sm:mb-5 max-w-lg">
                {slide.description}
              </p>
              {slide.ctaLink.startsWith('http') ? (
                <a
                  href={slide.ctaLink}
                  className="inline-flex items-center gap-2 rounded-xl bg-white text-[#031538] hover:bg-white/95 font-semibold px-5 py-3 sm:px-6 sm:py-3.5 text-sm shadow-xl transition-all hover:shadow-2xl hover:-translate-y-0.5"
                >
                  {slide.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </a>
              ) : (
                <Link
                  to={slide.ctaLink}
                  className="inline-flex items-center gap-2 rounded-xl bg-white text-[#031538] hover:bg-white/95 font-semibold px-5 py-3 sm:px-6 sm:py-3.5 text-sm shadow-xl transition-all hover:shadow-2xl hover:-translate-y-0.5"
                >
                  {slide.ctaText}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              )}
          </div>
        </div>
      </div>

        {/* Arrows */}
      <button
          type="button"
          onClick={() => go((current - 1 + slides.length) % slides.length)}
          className="absolute left-3 sm:left-4 md:left-6 top-1/2 -translate-y-1/2 z-30 rounded-full p-2.5 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        aria-label="Previous slide"
      >
          <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>
      <button
          type="button"
          onClick={() => go((current + 1) % slides.length)}
          className="absolute right-3 sm:right-4 md:right-6 top-1/2 -translate-y-1/2 z-30 rounded-full p-2.5 sm:p-3 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 transition-all hover:scale-110 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
        aria-label="Next slide"
      >
          <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
      </button>

        {/* Dots + slide count */}
        <div className="absolute bottom-3 sm:bottom-4 left-0 right-0 z-30 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
          <div className="flex gap-2">
            {slides.map((_, i) => (
          <button
                key={i}
                type="button"
                onClick={() => go(i)}
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/50 focus-visible:ring-offset-2 focus-visible:ring-offset-transparent ${
                  i === current ? 'w-6 sm:w-8 bg-white' : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/60'
                }`}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === current ? 'true' : undefined}
          />
        ))}
          </div>
          <span className="text-xs text-white/60 font-medium tabular-nums">
            {current + 1} / {slides.length}
          </span>
      </div>

        {/* Progress bar */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 sm:h-1 bg-white/10 z-30">
          <div
            key={current}
            className="h-full bg-gradient-to-r from-[#0A4DA2] to-[#06b6d4]"
            style={{ animation: 'hero-progress 5.5s linear forwards' }}
          />
        </div>
      </div>

      <style>{`
        @keyframes hero-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </section>
  );
};

export default HeroSlideshow;
