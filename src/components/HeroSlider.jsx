'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from 'lucide-react';

export default function HeroSlider({ slides }) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    if (!slides || slides.length === 0) return;
    const interval = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % slides.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [slides]);

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % slides.length);
  };

  if (!slides || slides.length === 0) return null;

  return (
    <section className="relative min-h-screen w-full flex items-center overflow-hidden bg-primary">
      {/* Background Layer */}
      <div className="absolute inset-0 z-0">
        {slides.map((slide, idx) => {
          const isActive = idx === activeIdx;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
                isActive ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
            >
              {idx === 0 ? (
                <video
                  className="w-full h-full object-cover"
                  autoPlay
                  loop
                  muted
                  playsInline
                >
                  <source src="/assets/video/cargo_ship.mp4" type="video/mp4" />
                </video>
              ) : (
                <img
                  src={slide.image.startsWith('/') ? slide.image : `/${slide.image}`}
                  alt={slide.headline}
                  className="w-full h-full object-cover animate-[scale-slow_20s_infinite_alternate]"
                />
              )}
              {/* Dark Cinematic Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/70 to-transparent" />
            </div>
          );
        })}
      </div>

      {/* Content Layer */}
      <div className="relative z-10 w-full px-5 sm:px-8 md:px-12 max-w-7xl mx-auto pt-28 pb-28 md:pt-32 md:pb-24">
        <div className="max-w-3xl text-white">
          {/* Badge */}
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent/20 border border-accent/30 text-accent font-semibold text-[10px] sm:text-xs uppercase tracking-widest mb-5 animate-pulse">
            <span className="w-2 h-2 rounded-full bg-accent shrink-0"></span>
            Nigeria's Premier Import &amp; Export Partner
          </span>

          {/* Slides */}
          <div className="min-h-[260px] sm:min-h-[240px] flex flex-col justify-center">
            {slides.map((slide, idx) => {
              if (idx !== activeIdx) return null;
              return (
                <div key={slide.id} className="animate-[fadeInUp_0.8s_ease]">
                  <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4 leading-tight">
                    {slide.headline}
                  </h1>
                  <p className="font-sans text-sm md:text-base text-white/80 mb-8 max-w-xl leading-relaxed">
                    {slide.tagline}
                  </p>
                  <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                    <Link
                      href={slide.buttonLink === 'quote.html' ? '/quote' : slide.buttonLink.replace('.html', '')}
                      className="btn-premium bg-accent hover:shadow-xl text-primary font-bold px-6 py-3.5 rounded-xl flex items-center justify-center gap-2 text-sm"
                    >
                      {slide.buttonLabel} <ArrowRight className="w-4 h-4" />
                      <span className="btn-hover-bg bg-white"></span>
                    </Link>
                    <Link
                      href="/imports"
                      className="btn-premium border border-white/30 text-white font-bold px-6 py-3.5 rounded-xl hover:bg-white/10 text-sm flex items-center justify-center"
                    >
                      Import Catalog
                      <span className="btn-hover-bg bg-white/5"></span>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Slider Controls — bottom-right */}
      <div className="absolute bottom-6 right-5 sm:bottom-10 sm:right-12 z-30 flex gap-3">
        <button
          onClick={handlePrev}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 bg-primary/20 backdrop-blur-sm text-white hover:bg-accent hover:text-primary hover:border-accent transition-all flex items-center justify-center"
          aria-label="Previous Slide"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
        <button
          onClick={handleNext}
          className="w-10 h-10 sm:w-12 sm:h-12 rounded-full border border-white/20 bg-primary/20 backdrop-blur-sm text-white hover:bg-accent hover:text-primary hover:border-accent transition-all flex items-center justify-center"
          aria-label="Next Slide"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      </div>

      {/* Scroll indicator — desktop only */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/40 text-center animate-bounce hidden md:block">
        <span className="text-xs uppercase tracking-widest block mb-1">Scroll to explore</span>
        <ChevronDown className="w-5 h-5 mx-auto" />
      </div>
    </section>
  );
}
