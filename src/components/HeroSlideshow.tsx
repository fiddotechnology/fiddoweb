import { useState, useEffect } from 'react';
import {
  Server,
  Globe,
  Shield,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Zap,
  Lock,
} from 'lucide-react';
import { Button } from './ui/button';

const slides = [
  {
    id: 1,
    bgImage: '/images/c11.png',
    icon: Shield,
    badge: 'Cybersecurity',
    title: 'Your Digital Security, Our Priority',
    description: 'Enterprise-grade protection with advanced threat monitoring and 24/7 security operations.',
    ctaText: 'Explore Security',
    ctaLink: '/services/cyber-security',
    gradient: 'from-[#0A4DA2] to-[#052466]',
    accent: 'cyan-400',
  },
  {
    id: 2,
    bgImage: '/images/c22.png',
    icon: Server,
    badge: 'Hosting Infrastructure',
    title: '24/7 Global Network Operations',
    description: 'World-class hosting infrastructure ensuring maximum uptime and performance for your business.',
    ctaText: 'View Plans',
    ctaLink: '/hosting/web-hosting',
    gradient: 'from-[#052466] to-[#031538]',
    accent: 'cyan-500',
  },
  {
    id: 3,
    bgImage: '/images/c33.png',
    icon: Globe,
    badge: 'Innovation',
    title: 'Empowering Digital Transformation',
    description: 'Cutting-edge technology solutions designed to accelerate your business growth and success.',
    ctaText: 'Get Started',
    ctaLink: '/services',
    gradient: 'from-[#031538] to-[#0A4DA2]',
    accent: 'cyan-400',
  },
];

const HeroSlideshow = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    setTimeout(() => setIsAutoPlaying(true), 12000);
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % slides.length);
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + slides.length) % slides.length);
  };

  const currentSlideData = slides[currentSlide];
  const IconComponent = currentSlideData.icon;

  return (
    <div className="relative h-[650px] md:h-[750px] w-full overflow-hidden bg-[#031538]">
      {/* Background Images with Slide Transition */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentSlide 
                ? 'opacity-100 scale-100 z-10' 
                : 'opacity-0 scale-105 z-0'
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url('${slide.bgImage}')`,
                filter: 'brightness(0.7) saturate(1.2)',
              }}
            />
            
            {/* Brand Color Overlay */}
            <div className={`absolute inset-0 bg-gradient-to-br ${slide.gradient} opacity-75`} />
            
            {/* Subtle Pattern Overlay */}
            <div 
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: "url('data:image/svg+xml;utf8,<svg xmlns=\"http://www.w3.org/2000/svg\" width=\"100\" height=\"100\"><g fill=\"none\" stroke=\"%2306b6d4\" stroke-width=\"1\" opacity=\"0.3\"><path d=\"M0 50 H100 M50 0 V100\"/></g></svg>')",
                backgroundSize: '200px',
              }}
            />
          </div>
        ))}
      </div>

      {/* Content Section - Split Layout */}
      <div className="relative h-full flex items-center z-20">
        <div className="container mx-auto px-6 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            
            {/* Left Side - Content Card */}
            <div className="space-y-6 lg:space-y-8">
              {/* Badge */}
              <div className="inline-flex items-center gap-3">
                <div 
                  className="backdrop-blur-sm px-4 py-2 rounded-full border"
                  style={{
                    backgroundColor: currentSlideData.accent === 'cyan-400' 
                      ? 'rgba(34, 211, 238, 0.2)' 
                      : 'rgba(6, 182, 212, 0.2)',
                    borderColor: currentSlideData.accent === 'cyan-400'
                      ? 'rgba(34, 211, 238, 0.3)'
                      : 'rgba(6, 182, 212, 0.3)',
                  }}
                >
                  <div className="flex items-center gap-2">
                    <IconComponent className="w-5 h-5 text-cyan-400" />
                    <span className="text-cyan-400 text-sm font-semibold uppercase tracking-wider">
                      {currentSlideData.badge}
                    </span>
                  </div>
                </div>
              </div>

              {/* Main Title */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight">
                {currentSlideData.title}
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-gray-200 leading-relaxed max-w-xl">
                {currentSlideData.description}
              </p>

              {/* CTA Button */}
              <div className="pt-2">
                <Button 
                  asChild
                  size="lg"
                  className={`bg-gradient-to-r ${currentSlideData.gradient} hover:opacity-90 text-white text-base md:text-lg px-8 py-6 font-semibold shadow-2xl transition-all group border-0`}
                >
                  <a href={currentSlideData.ctaLink} className="inline-flex items-center gap-2">
                    {currentSlideData.ctaText}
                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </a>
                </Button>
              </div>

              {/* Feature Pills */}
              <div className="flex flex-wrap gap-3 pt-4">
                {[
                  { icon: Zap, text: 'Lightning Fast' },
                  { icon: Lock, text: 'Secure' },
                  { icon: Globe, text: 'Global Reach' },
                ].map((feature, idx) => (
                  <div 
                    key={idx}
                    className="bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-2 rounded-full flex items-center gap-2"
                  >
                    <feature.icon className="w-4 h-4 text-cyan-400" />
                    <span className="text-white text-sm font-medium">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Side - Visual Element (Optional decorative content) */}
            <div className="hidden lg:block relative">
              <div className="relative">
                {/* Decorative Elements */}
                <div className="absolute -top-8 -right-8 w-64 h-64 bg-cyan-400/20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-8 -left-8 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl"></div>
                
                {/* Stats Card */}
                <div className="relative bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 shadow-2xl">
                  <div className="space-y-6">
                    <div>
                      <div className="text-4xl font-bold text-white mb-1">99.9%</div>
                      <div className="text-cyan-400 text-sm font-medium">Uptime Guarantee</div>
                    </div>
                    <div className="h-px bg-white/20"></div>
                    <div>
                      <div className="text-4xl font-bold text-white mb-1">24/7</div>
                      <div className="text-cyan-400 text-sm font-medium">Expert Support</div>
                    </div>
                    <div className="h-px bg-white/20"></div>
                    <div>
                      <div className="text-4xl font-bold text-white mb-1">100+</div>
                      <div className="text-cyan-400 text-sm font-medium">Countries Served</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-3 md:p-4 transition-all group border border-white/20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="w-6 h-6 md:w-7 md:h-7 text-white group-hover:scale-110 transition-transform" />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-30 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full p-3 md:p-4 transition-all group border border-white/20"
        aria-label="Next slide"
      >
        <ChevronRight className="w-6 h-6 md:w-7 md:h-7 text-white group-hover:scale-110 transition-transform" />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentSlide
                ? 'w-10 bg-cyan-400 shadow-lg shadow-cyan-400/50'
                : 'w-2 bg-white/40 hover:bg-white/60'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10 z-30">
        <div
          className={`h-full bg-gradient-to-r ${currentSlideData.gradient} transition-all duration-6000 ease-linear`}
          style={{
            width: isAutoPlaying ? '100%' : '0%',
            animation: isAutoPlaying ? 'progress 6s linear' : 'none',
          }}
        />
      </div>

      <style>{`
        @keyframes progress {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </div>
  );
};

export default HeroSlideshow;
