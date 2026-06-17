'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, PhoneCall, MailOpen, MapPin, MessageSquare, MessageCircle, Map, CheckCircle2 } from 'lucide-react';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'general',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    setIsSuccess(false);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          full_name: formData.name,
          email: formData.email,
          phone: formData.phone,
          service_category: formData.service,
          message: formData.message,
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        setFormData({
          name: '',
          email: '',
          phone: '',
          service: 'general',
          message: ''
        });
      } else {
        const err = await response.json();
        setErrorMsg(err.message || 'Failed to submit inquiry. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('A network error occurred. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* PAGE HEADER SECTION */}
      <section className="relative flex items-end overflow-hidden bg-primary -mt-[72px] pt-[72px] md:-mt-[106px] md:pt-[106px] min-h-[280px] sm:min-h-[350px] md:min-h-[400px]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1516387938699-a93567ec168e?q=80&w=2071&auto=format&fit=crop"
            alt="Customer Service"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/30" />
        </div>
        <div className="relative z-10 w-full px-6 md:px-12 max-w-7xl mx-auto text-white pb-10 md:pb-14">
          <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-3">Get In Touch</span>
          <h1 className="font-heading text-4xl md:text-6xl font-extrabold tracking-tight mb-4">Let's Connect</h1>
          <p className="text-white/80 max-w-2xl text-sm md:text-base leading-relaxed">
            Our trade desk representatives are online to answer inquiries about product inventory, commodity exporting, and custom clearing compliance.
          </p>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 text-sm text-slate-500 flex gap-2 items-center">
        <Link href="/" className="hover:text-primary transition-colors hover-lift">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-primary font-medium">Contact</span>
      </div>

      {/* CONTACT LAYOUT SECTION */}
      <section className="py-12 max-w-7xl mx-auto px-6 md:px-12 mb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Contact Form Box */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-8 md:p-12 rounded-3xl border border-slate-200/50 shadow-sm">
            <h2 className="font-heading text-2xl font-bold text-primary mb-2 font-heading">Send Us a Message</h2>
            <p className="text-slate-500 text-xs mb-8">We will review your inquiry and connect within 2 hours during normal business operations.</p>

            {errorMsg && (
              <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-100 mb-4">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="john@company.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="+234..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Service Category</label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                  >
                    <option value="vehicle-import">Vehicle Importation</option>
                    <option value="appliance-import">Electronics & Appliances Importation</option>
                    <option value="crop-export">Agricultural Crop Exportation</option>
                    <option value="textile-export">Textiles Exportation</option>
                    <option value="general">General Inquiries</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Message Description</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Provide details about the vehicles, appliances, or crops you are interested in purchasing or exporting..."
                  rows="5"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm resize-none"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-premium w-full text-center bg-primary text-white py-4 rounded-xl font-bold text-sm shadow-md"
              >
                {isSubmitting ? 'Submitting Inquiry...' : 'Submit Inquiry'}
                <span className="btn-hover-bg bg-secondary"></span>
              </button>
            </form>

            {isSuccess && (
              <div className="mt-6 bg-green-50 border border-green-200 text-green-700 px-6 py-4 rounded-2xl text-sm font-medium flex items-center gap-3 animate-[fadeIn_0.5s_ease]">
                <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
                <span>Thank you! Your message has been sent successfully. Our trade specialists will contact you shortly.</span>
              </div>
            )}
          </div>

          {/* Contact Details Side Column */}
          <div className="lg:col-span-5 space-y-8">
            {/* Live WhatsApp Desk Card */}
            <div className="bg-primary text-white p-8 rounded-3xl border border-white/5 shadow-lg relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:scale-110 transition-transform duration-500">
                <MessageSquare className="w-48 h-48" />
              </div>
              
              <span className="bg-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded mb-4 inline-block">Direct Support</span>
              <h3 className="font-heading text-2xl font-bold mb-2">WhatsApp Live Chat</h3>
              <p className="text-white/60 text-xs mb-6">Skip forms and talk directly with our clearing compliance officers via WhatsApp.</p>
              
              <a
                href="https://wa.me/2348031234567"
                target="_blank"
                rel="noreferrer"
                className="btn-premium bg-[#25D366] hover:shadow-xl text-white font-bold px-6 py-3 rounded-xl text-sm flex items-center gap-2 max-w-xs justify-center"
              >
                <MessageCircle className="w-5 h-5" /> Chat with Compliance Desk
                <span className="btn-hover-bg bg-[#128C7E]"></span>
              </a>
            </div>

            {/* Headquarters Details */}
            <div className="bg-white p-8 rounded-3xl border border-slate-200/50 shadow-sm space-y-6">
              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-primary mb-1">Lagos Headquarters</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    CMO Plaza, Apapa Road near Terminal Entrance,<br />
                    Apapa, Lagos, Nigeria.
                  </p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <PhoneCall className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-primary mb-1 font-heading">Phone Line</h4>
                  <p className="text-xs text-slate-500">+234 803 123 4567</p>
                </div>
              </div>

              <div className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/5 flex items-center justify-center text-primary shrink-0">
                  <MailOpen className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-heading font-bold text-sm text-primary mb-1 font-heading">General Inquiries Email</h4>
                  <p className="text-xs text-slate-500">info@cmo-imports.com</p>
                </div>
              </div>
            </div>

            {/* Map Graphics Container */}
            <div className="relative w-full h-[220px] rounded-3xl overflow-hidden border border-slate-200 shadow-sm bg-slate-100 flex items-center justify-center">
              <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop')" }}></div>
              <div className="relative z-10 text-center p-6 bg-white/90 backdrop-blur-sm rounded-2xl max-w-xs border border-slate-200">
                <Map className="w-8 h-8 text-primary mx-auto mb-2" />
                <h4 className="font-heading font-bold text-xs text-primary mb-1">Lagos Custom Hub Map</h4>
                <p className="text-[10px] text-slate-500">Coordinates: 6.4449° N, 3.3644° E</p>
                <a
                  href="https://maps.google.com/?q=Apapa,Lagos,Nigeria"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-block mt-3 text-[11px] text-accent font-bold hover:underline"
                >
                  Open on Google Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
