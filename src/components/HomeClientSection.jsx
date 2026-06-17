'use client';

import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const fallbackTestimonials = [
  {
    text: "CMO Imports has completely streamlined our machinery import stream. Sourced and cleared our heavy cargo 5 days ahead of schedule with transparent duties. Exceptional communication throughout.",
    author: "Olawale Alabi",
    role: "Director of Operations, West Africa Agro-Machinery Ltd",
    initials: "OA"
  },
  {
    text: "We export agricultural commodity products to the UK and USA. The logistical coordination and paperwork verification from CMO trade consultants have eliminated any custom holds. A truly strategic partner.",
    author: "Chinedu Ike",
    role: "Founder, Ike Organic Farm Exports",
    initials: "CI"
  },
  {
    text: "Speed is the main currency in our business. CMO's air freight team handled our medical appliances delivery with absolute priority and zero friction. We highly recommend their team.",
    author: "Amina Mohammed",
    role: "Supply Chain Manager, Horizon Healthcare Nigeria",
    initials: "AM"
  }
];

export default function HomeClientSection({ initialStats, initialTestimonials }) {
  const testimonials = initialTestimonials && initialTestimonials.length > 0 ? initialTestimonials : fallbackTestimonials;
  const [activeIdx, setActiveIdx] = useState(0);
  const [years, setYears] = useState(0);
  const [shipments, setShipments] = useState(0);
  const [countries, setCountries] = useState(0);
  const [retention, setRetention] = useState(0);

  const statYears = initialStats?.years || 15;
  const statYearsLabel = initialStats?.years_label || 'Years in Business';
  const statShipments = initialStats?.shipments || 500;
  const statShipmentsLabel = initialStats?.shipments_label || 'Shipments Handled';
  const statCountries = initialStats?.countries || 20;
  const statCountriesLabel = initialStats?.countries_label || 'Countries Served';
  const statRetention = initialStats?.retention || 98;
  const statRetentionLabel = initialStats?.retention_label || 'Client Retention';

  useEffect(() => {
    const duration = 2000;
    const steps = 50;
    const intervalTime = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step += 1;
      setYears(Math.min(statYears, Math.floor((statYears / steps) * step)));
      setShipments(Math.min(statShipments, Math.floor((statShipments / steps) * step)));
      setCountries(Math.min(statCountries, Math.floor((statCountries / steps) * step)));
      setRetention(Math.min(statRetention, Math.floor((statRetention / steps) * step)));
      if (step >= steps) clearInterval(timer);
    }, intervalTime);

    return () => clearInterval(timer);
  }, [statYears, statShipments, statCountries, statRetention]);

  const handlePrev = () => setActiveIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  const handleNext = () => setActiveIdx((prev) => (prev + 1) % testimonials.length);

  return (
    <>
      {/* STATS & COUNTERS SECTION */}
      <section className="py-14 md:py-20 bg-primary text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 md:w-96 h-64 md:h-96 bg-accent/5 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-64 md:w-96 h-64 md:h-96 bg-secondary/20 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-12 text-center">
            {[
              { value: years, suffix: statYears === 15 ? '+' : '', label: statYearsLabel },
              { value: shipments, suffix: statShipments === 500 ? '+' : '', label: statShipmentsLabel },
              { value: countries, suffix: statCountries === 20 ? '+' : '', label: statCountriesLabel },
              { value: retention, suffix: '%', label: statRetentionLabel },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-heading text-4xl sm:text-5xl md:text-6xl font-extrabold text-accent mb-2">
                  <span>{stat.value}</span>{stat.suffix}
                </p>
                <p className="text-[10px] sm:text-xs uppercase tracking-widest text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS SECTION */}
      <section className="py-16 md:py-24 bg-[#F1F3F5]/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 md:px-12">
          <div className="text-center mb-10 md:mb-16">
            <span className="text-accent font-bold text-sm uppercase tracking-widest block mb-3">Client Feedback</span>
            <h2 className="font-heading text-2xl sm:text-3xl md:text-5xl font-extrabold text-primary">What Our Partners Say</h2>
            <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="max-w-4xl mx-auto relative">
            <div className="overflow-hidden bg-white p-6 sm:p-8 md:p-16 rounded-3xl shadow-sm border border-slate-200/50 min-h-[280px] flex flex-col justify-between">
              <div className="relative flex-1 flex flex-col justify-between">
                {testimonials.map((t, idx) => {
                  const isActive = idx === activeIdx;
                  return (
                    <div
                      key={t.author}
                      className={`transition-opacity duration-500 flex flex-col justify-between h-full ${
                        isActive ? 'opacity-100 block' : 'opacity-0 hidden'
                      }`}
                    >
                      <p className="text-sm sm:text-base md:text-lg text-slate-700 italic leading-relaxed">
                        &ldquo;{t.text}&rdquo;
                      </p>
                      <div className="flex items-center gap-3 mt-6">
                        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-slate-200 flex items-center justify-center font-bold text-primary shrink-0 text-sm">
                          {t.initials}
                        </div>
                        <div>
                          <h4 className="font-bold text-sm text-primary">{t.author}</h4>
                          <p className="text-[11px] text-slate-500">{t.role}</p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Slider Controls */}
            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-slate-300 hover:border-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center text-slate-600"
                aria-label="Previous Testimonial"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-slate-300 hover:border-primary hover:bg-primary hover:text-white transition-all flex items-center justify-center text-slate-600"
                aria-label="Next Testimonial"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
