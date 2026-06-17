import React from 'react';
import Link from 'next/link';
import { Scale, Zap, ShieldCheck, Eye, ChevronRight } from 'lucide-react';
import { createAdminClient } from '../../lib/supabase/admin';

export const metadata = {
  title: 'About Us | CMO Imports & Exports',
  description: 'Learn about CMO Imports, our values, our team, and our founding story. We import premium consumer goods and export West African agricultural products directly.',
};

export default async function AboutPage() {
  const values = [
    {
      icon: <Scale className="w-6 h-6" />,
      title: 'Integrity',
      desc: 'Honest trade declarations, transparent custom payments, and complete adherence to global trade regulations.'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: 'Speed',
      desc: 'Rapid shipment processing and port clearances. We ensure our inventory reaches customers and partners without delay.'
    },
    {
      icon: <ShieldCheck className="w-6 h-6" />,
      title: 'Reliability',
      desc: 'Secure sourcing and handling protocols at every stage, assuring that every product delivered is in pristine condition.'
    },
    {
      icon: <Eye className="w-6 h-6" />,
      title: 'Transparency',
      desc: 'Upfront, transparent pricing with zero hidden clearing costs. You know exactly what you are paying for.'
    }
  ];

  const supabase = createAdminClient();

  // Fetch milestones from Supabase
  const { data: milestonesData } = await supabase
    .from('milestones')
    .select('*')
    .order('sort_order', { ascending: true });

  const milestones = (milestonesData || []).map(m => ({
    year: m.year,
    title: m.title,
    desc: m.description
  }));

  // Fetch board members from Supabase
  const { data: leadersData } = await supabase
    .from('team_members')
    .select('*')
    .eq('is_active', true)
    .order('sort_order', { ascending: true });

  const leaders = (leadersData || []).map(l => ({
    id: l.id,
    name: l.full_name,
    role: l.role_title,
    bio: l.bio,
    image: l.photo_url || '',
    initials: l.initials || l.full_name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
  }));

  return (
    <div>
      {/* PAGE HEADER SECTION (CINEMATIC IMAGE HERO) */}
      <section className="relative flex items-end overflow-hidden bg-primary -mt-[72px] pt-[72px] md:-mt-[106px] md:pt-[106px] min-h-[280px] sm:min-h-[350px] md:min-h-[400px]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?q=80&w=2070&auto=format&fit=crop"
            alt="Cargo Terminal"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/30" />
        </div>
        <div className="relative z-10 w-full px-6 md:px-12 max-w-7xl mx-auto text-white pb-10 md:pb-14">
          <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-3">Who We Are</span>
          <h1 className="font-heading text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight mb-4">Our Legacy &amp; Mission</h1>
          <p className="text-white/80 max-w-2xl text-sm md:text-base leading-relaxed">
            Sourcing premium global products for the domestic market, and delivering high-grade West African commodities to global trade partners.
          </p>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 text-sm text-slate-500 flex gap-2 items-center">
        <Link href="/" className="hover:text-primary transition-colors hover-lift">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-primary font-medium">About</span>
      </div>

      {/* COMPANY STORY */}
      <section className="py-12 md:py-16 max-w-7xl mx-auto px-5 sm:px-8 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 items-center">
        <div>
          <span className="text-accent font-bold text-sm uppercase tracking-widest block mb-3">Our Roots</span>
          <h2 className="font-heading text-3xl md:text-4xl font-extrabold text-primary mb-6 font-heading">Pioneering Trade Connections</h2>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed mb-6">
            Founded in Lagos, Nigeria, CMO Imports commenced operations with a simple mission: to make international trade direct and accessible. We handle direct procurement, shipping, compliance, and customs clearance internally to bring premium goods directly to domestic buyers, and reliable crops directly to international buyers.
          </p>
          <p className="text-slate-600 text-sm md:text-base leading-relaxed">
            Today, we import and export thousands of tons of high-demand items annually, focusing on Grade-A vehicles, computing equipment, household appliances, and West African agricultural commodities such as cocoa beans, cashews, ginger, and sesame seeds.
          </p>
        </div>
        <div className="relative">
          <div className="absolute -inset-4 bg-accent/10 rounded-3xl -rotate-2" />
          <img
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070&auto=format&fit=crop"
            alt="Logistics Center"
            className="relative w-full h-[320px] md:h-[400px] object-cover rounded-3xl shadow-xl"
          />
        </div>
      </section>

      {/* VALUES SECTION */}
      <section className="py-20 bg-primary text-white relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-bold text-sm uppercase tracking-widest block mb-3">Core Pillars</span>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold mb-4 font-heading">Values that Drive Us</h2>
            <p className="text-white/60 text-sm md:text-base leading-relaxed">Our daily operations, trade relations, and customer support are guided by four unyielding principles.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {values.map((v) => (
              <div key={v.title} className="bg-white/5 border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent mb-6">
                  {v.icon}
                </div>
                <h3 className="font-heading text-xl font-bold mb-3 font-heading">{v.title}</h3>
                <p className="text-xs text-white/60 leading-relaxed">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TIMELINE OF MILESTONES */}
      <section className="py-24 max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-accent font-bold text-sm uppercase tracking-widest block mb-3">Our History</span>
          <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-primary font-heading">Strategic Milestones</h2>
          <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Wrapper */}
        <div className="relative border-l-2 border-slate-200 ml-4 md:ml-0 md:grid md:grid-cols-2 md:border-l-0 md:before:absolute md:before:left-1/2 md:before:-translate-x-px md:before:w-0.5 md:before:h-full md:before:bg-slate-200">
          {milestones.map((m, idx) => {
            const isLeft = idx % 2 === 0;
            return (
              <React.Fragment key={m.year}>
                {/* Event */}
                <div className={`relative pb-16 md:pb-12 ${isLeft ? 'md:pr-12 md:text-right' : 'md:pl-12 md:col-start-2'} group`}>
                  {/* Dot indicator */}
                  <div
                    className={`absolute top-1.5 w-4 h-4 rounded-full border-4 border-bglight bg-accent group-hover:scale-125 transition-transform z-10 ${
                      isLeft ? 'left-[-9px] md:left-auto md:right-[-9px]' : 'left-[-9px]'
                    }`}
                  />
                  <div className={isLeft ? 'ml-8 md:ml-0' : 'ml-8'}>
                    <span className="font-heading font-extrabold text-xl text-accent block mb-1">{m.year}</span>
                    <h3 className="font-heading font-bold text-lg text-primary mb-2 font-heading">{m.title}</h3>
                    <p className={`text-sm text-slate-600 leading-relaxed max-w-md ${isLeft ? 'md:ml-auto' : ''}`}>
                      {m.desc}
                    </p>
                  </div>
                </div>
                {/* Filler for spacing */}
                {isLeft && <div className="hidden md:block" />}
              </React.Fragment>
            );
          })}
        </div>
      </section>

      {/* LEADERSHIP TEAM SECTION */}
      <section className="py-24 bg-[#F1F3F5]/40 border-t border-slate-200/50">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-bold text-sm uppercase tracking-widest block mb-3">Our Leaders</span>
            <h2 className="font-heading text-3xl md:text-5xl font-extrabold text-primary font-heading">Board of Management</h2>
            <div className="w-16 h-1 bg-accent mx-auto mt-4 rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {leaders.map((l) => (
              <div key={l.id || l.name} className="bg-white p-6 rounded-3xl border border-slate-200/50 shadow-sm hover-lift">
                <div className="w-full aspect-[4/5] bg-primary/5 rounded-2xl overflow-hidden flex items-center justify-center font-heading text-5xl font-bold text-primary mb-6">
                  {l.image ? (
                    <img src={l.image} alt={l.name} className="w-full h-full object-cover" />
                  ) : (
                    l.initials || l.name.split(' ').map(n => n[0]).join('').substring(0, 2)
                  )}
                </div>
                <h3 className="font-heading font-bold text-lg text-primary font-heading">{l.name}</h3>
                <p className="text-xs text-accent uppercase tracking-widest font-semibold mt-1">{l.role}</p>
                <p className="text-xs text-slate-500 mt-3">{l.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
