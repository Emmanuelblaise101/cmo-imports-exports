'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronRight, ArrowLeft, ArrowRight, Check, CheckCircle2 } from 'lucide-react';

export default function QuotePage() {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [summaryData, setSummaryData] = useState(null);

  const [formData, setFormData] = useState({
    shipmentType: '',
    originCountry: '',
    originCity: '',
    destCountry: '',
    destCity: '',
    cargoWeight: '',
    cargoCategory: '',
    cargoValue: '',
    cargoDims: '',
    contactName: '',
    contactCompany: '',
    contactEmail: '',
    contactPhone: '',
    contactNotes: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleNext = () => {
    if (step === 1 && !formData.shipmentType) {
      setErrorMsg('Please select a trade category.');
      return;
    }
    setErrorMsg('');
    setStep(s => s + 1);
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep(s => s - 1);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_info: {
            name: formData.contactName,
            email: formData.contactEmail,
            phone: formData.contactPhone,
            company: formData.contactCompany || 'Individual',
            location: `${formData.destCity}, ${formData.destCountry}`
          },
          items: [
            {
              product_id: 'custom-rfq',
              product_name: formData.shipmentType,
              product_type: formData.shipmentType.toLowerCase().includes('export') ? 'export' : 'import',
              quantity: 1,
              notes: `Cargo Weight/Qty: ${formData.cargoWeight}\nValue: $${formData.cargoValue}\nSpecs/Dims: ${formData.cargoDims}\nOrigin: ${formData.originCity}, ${formData.originCountry}\nAdditional Notes: ${formData.contactNotes}`
            }
          ],
          step_data: formData
        })
      });

      if (response.ok) {
        const result = await response.json();
        setSummaryData(result);
        setStep(4);
      } else {
        const err = await response.json();
        setErrorMsg(err.message || 'Failed to submit quote. Please try again.');
      }
    } catch (err) {
      console.error(err);
      setErrorMsg('A network error occurred. Please check your connection.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getStepClass = (stepNum) => {
    if (step > stepNum) {
      return 'border-accent bg-accent text-primary';
    } else if (step === stepNum) {
      return 'border-accent bg-primary text-accent shadow-md';
    } else {
      return 'border-slate-300 bg-slate-100 text-slate-400';
    }
  };

  return (
    <div>
      {/* PAGE HEADER SECTION */}
      <section className="relative flex items-end overflow-hidden bg-primary -mt-[72px] pt-[72px] md:-mt-[106px] md:pt-[106px] min-h-[240px] sm:min-h-[300px] md:min-h-[360px]">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop"
            alt="Trade Inquiry"
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/75 to-primary/30" />
        </div>
        <div className="relative z-10 w-full px-6 md:px-12 max-w-7xl mx-auto text-white pb-10 md:pb-14">
          <h1 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight mb-4 font-heading">
            Request an Import or Export Quote
          </h1>
          <p className="text-white/80 max-w-2xl text-sm md:text-base leading-relaxed">
            Submit your procurement or export requirements below. Our trade analysts will calculate landing costs, product pricing, and custom clearing parameters for your selected goods.
          </p>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-6 text-sm text-slate-500 flex gap-2 items-center">
        <Link href="/" className="hover:text-primary transition-colors hover-lift">Home</Link>
        <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
        <span className="text-primary font-medium">Request Quote</span>
      </div>

      {/* MULTI-STEP FORM SECTION */}
      <section className="py-8 md:py-12 max-w-4xl mx-auto px-5 sm:px-6 mb-16 md:mb-24">
        <div className="bg-white p-6 sm:p-8 md:p-12 rounded-3xl border border-slate-200/50 shadow-sm">
          
          {/* Progress Bar Navigation Header */}
          {step < 4 && (
            <div className="relative flex justify-between items-center mb-12 max-w-md mx-auto z-10">
              {/* Connecting Line Background */}
              <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-1 bg-slate-100 -z-10 rounded"></div>
              {/* Connecting Line Fill Progress */}
              <div
                className="absolute left-0 top-1/2 -translate-y-1/2 h-1 bg-accent -z-10 rounded transition-all duration-500"
                style={{ width: `${((step - 1) / 3) * 100}%` }}
              ></div>

              {/* Step 1 Dot */}
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all duration-300 ${getStepClass(1)}`}>
                  {step > 1 ? <Check className="w-4 h-4" /> : '1'}
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-500 mt-2">Route</span>
              </div>
              {/* Step 2 Dot */}
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all duration-300 ${getStepClass(2)}`}>
                  {step > 2 ? <Check className="w-4 h-4" /> : '2'}
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-500 mt-2">Cargo</span>
              </div>
              {/* Step 3 Dot */}
              <div className="flex flex-col items-center">
                <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all duration-300 ${getStepClass(3)}`}>
                  '3'
                </div>
                <span className="text-[10px] uppercase font-bold text-slate-500 mt-2">Contact</span>
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-100 mb-6">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            
            {/* STEP 1: Shipment Type & Route */}
            {step === 1 && (
              <div className="space-y-6 animate-[fadeIn_0.4s_ease]">
                <h3 className="font-heading text-xl font-bold text-primary mb-6 pb-2 border-b border-slate-100 font-heading">
                  Step 1: Trade Category & Destination
                </h3>
                
                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Trade Operation Mode</label>
                  <select
                    name="shipmentType"
                    value={formData.shipmentType}
                    onChange={handleChange}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    required
                  >
                    <option value="">-- Select Trade Category --</option>
                    <optgroup label="Import Goods (CMO Imports)">
                      <option value="Import: Vehicles / Cars">Vehicles & Cars</option>
                      <option value="Import: Laptops & Computers">Laptops & Computers</option>
                      <option value="Import: Smart Refrigerators">Smart Refrigerators</option>
                      <option value="Import: Home Appliances">Home Electrical Appliances</option>
                    </optgroup>
                    <optgroup label="Export Goods (CMO Exports)">
                      <option value="Export: Cocoa Beans">Premium Cocoa Beans</option>
                      <option value="Export: Cashew Nuts">Raw Cashew Nuts</option>
                      <option value="Export: Sesame Seeds">Sesame Seeds</option>
                      <option value="Export: Ginger">Split-Dried Ginger</option>
                      <option value="Export: Charcoal">Hardwood Charcoal</option>
                      <option value="Export: Textiles">Cotton & Textiles</option>
                    </optgroup>
                  </select>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase text-primary tracking-wider">Origin Location</h4>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Country</label>
                      <input
                        type="text"
                        name="originCountry"
                        value={formData.originCountry}
                        onChange={handleChange}
                        placeholder="e.g. China"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">City / Port</label>
                      <input
                        type="text"
                        name="originCity"
                        value={formData.originCity}
                        onChange={handleChange}
                        placeholder="e.g. Shenzhen"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-xs font-bold uppercase text-primary tracking-wider">Destination Location</h4>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">Country</label>
                      <input
                        type="text"
                        name="destCountry"
                        value={formData.destCountry}
                        onChange={handleChange}
                        placeholder="e.g. Nigeria"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[10px] font-bold text-slate-400 uppercase">City / Port</label>
                      <input
                        type="text"
                        name="destCity"
                        value={formData.destCity}
                        onChange={handleChange}
                        placeholder="e.g. Apapa, Lagos"
                        className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-6 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-premium bg-primary text-white font-bold px-8 py-4 rounded-xl text-sm flex items-center gap-2"
                  >
                    Next Step <ArrowRight className="w-4 h-4" />
                    <span className="btn-hover-bg bg-secondary"></span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 2: Cargo Parameters */}
            {step === 2 && (
              <div className="space-y-6 animate-[fadeIn_0.4s_ease]">
                <h3 className="font-heading text-xl font-bold text-primary mb-6 pb-2 border-b border-slate-100 font-heading">
                  Step 2: Order Volume & Details
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Weight / Quantity (e.g. 1 Unit, 50 Tons)</label>
                    <input
                      type="text"
                      name="cargoWeight"
                      value={formData.cargoWeight}
                      onChange={handleChange}
                      placeholder="e.g. 1 Unit, 50 Tons"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Cargo Category</label>
                    <select
                      name="cargoCategory"
                      value={formData.cargoCategory}
                      onChange={handleChange}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    >
                      <option value="">-- Select Product Category --</option>
                      <option value="Vehicles">Vehicles & Cars</option>
                      <option value="Electronics">Computing & Electronics</option>
                      <option value="Appliances">Home Appliances</option>
                      <option value="Agriculture">Agricultural Commodities</option>
                      <option value="Textiles">Textiles & Ankara Prints</option>
                      <option value="Other">Other Goods</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Estimated Order Value ($ USD)</label>
                    <input
                      type="number"
                      name="cargoValue"
                      value={formData.cargoValue}
                      onChange={handleChange}
                      placeholder="e.g. 25000"
                      min="1"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Package Specifications / Special Marks (optional)</label>
                    <input
                      type="text"
                      name="cargoDims"
                      value={formData.cargoDims}
                      onChange={handleChange}
                      placeholder="e.g. 120x80x160 cm, Bubble wrap"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div className="pt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="btn-premium border border-slate-300 text-primary font-bold px-8 py-4 rounded-xl text-sm flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                    <span className="btn-hover-bg bg-slate-50"></span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="btn-premium bg-primary text-white font-bold px-8 py-4 rounded-xl text-sm flex items-center gap-2"
                  >
                    Next Step <ArrowRight className="w-4 h-4" />
                    <span className="btn-hover-bg bg-secondary"></span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 3: Contact & Notes */}
            {step === 3 && (
              <div className="space-y-6 animate-[fadeIn_0.4s_ease]">
                <h3 className="font-heading text-xl font-bold text-primary mb-6 pb-2 border-b border-slate-100 font-heading">
                  Step 3: Contact Information
                </h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Full Name</label>
                    <input
                      type="text"
                      name="contactName"
                      value={formData.contactName}
                      onChange={handleChange}
                      required
                      placeholder="John Doe"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Company Name (optional)</label>
                    <input
                      type="text"
                      name="contactCompany"
                      value={formData.contactCompany}
                      onChange={handleChange}
                      placeholder="e.g. Apex Agri Trade"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Email Address</label>
                    <input
                      type="email"
                      name="contactEmail"
                      value={formData.contactEmail}
                      onChange={handleChange}
                      required
                      placeholder="john@company.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Phone / WhatsApp Number</label>
                    <input
                      type="tel"
                      name="contactPhone"
                      value={formData.contactPhone}
                      onChange={handleChange}
                      required
                      placeholder="e.g. +234..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-semibold uppercase text-slate-500 tracking-wider">Special Requests / Order Notes (optional)</label>
                  <textarea
                    name="contactNotes"
                    value={formData.contactNotes}
                    onChange={handleChange}
                    placeholder="Please list any specific vehicle trims, product variants, or packaging preferences required..."
                    rows="4"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-900 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-sm resize-none"
                  />
                </div>

                <div className="pt-6 flex justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="btn-premium border border-slate-300 text-primary font-bold px-8 py-4 rounded-xl text-sm flex items-center gap-2"
                  >
                    <ArrowLeft className="w-4 h-4" /> Back
                    <span className="btn-hover-bg bg-slate-50"></span>
                  </button>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="btn-premium bg-accent hover:shadow-xl text-primary font-bold px-8 py-4 rounded-xl text-sm flex items-center gap-2"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit RFQ Request'} <Check className="w-4 h-4" />
                    <span className="btn-hover-bg bg-white"></span>
                  </button>
                </div>
              </div>
            )}

            {/* STEP 4: Confirmation screen */}
            {step === 4 && summaryData && (
              <div className="text-center py-8 space-y-6 animate-[fadeIn_0.4s_ease]">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-green-600 mx-auto mb-4">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                
                <h3 className="font-heading text-3xl font-extrabold text-primary font-heading">Request Submitted!</h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto">
                  Your quote parameters have been logged. Our trade desk will verify stock availability, clearing costs, and export duties.
                </p>
                
                {/* Summary card box */}
                <div className="bg-slate-50 p-6 rounded-2xl max-w-lg mx-auto text-left space-y-4 text-xs border border-slate-200/50">
                  <div className="flex justify-between font-mono">
                    <span className="text-slate-400 font-bold">RFQ REF:</span>
                    <span className="text-primary font-extrabold font-mono">{summaryData.id}</span>
                  </div>
                  <hr className="border-slate-200" />
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Service Type:</span>
                    <span className="font-bold text-slate-800">{formData.shipmentType}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Transit Route:</span>
                    <span className="font-bold text-slate-800">
                      {formData.originCity && formData.originCountry
                        ? `${formData.originCity}, ${formData.originCountry}`
                        : 'N/A'}{' '}
                      ➔ {formData.destCity}, {formData.destCountry}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Order Parameters:</span>
                    <span className="font-bold text-slate-800">
                      {formData.cargoWeight} • Category: {formData.cargoCategory}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400 font-semibold">Contact:</span>
                    <span className="font-bold text-slate-800">
                      {formData.contactName} ({formData.contactPhone})
                    </span>
                  </div>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row justify-center gap-4">
                  <Link href="/" className="btn-premium bg-primary text-white font-bold px-6 py-3 rounded-xl text-sm">
                    Back to Home
                    <span className="btn-hover-bg bg-secondary"></span>
                  </Link>
                  <Link
                    href="/imports"
                    className="btn-premium border border-slate-300 text-primary font-bold px-6 py-3 rounded-xl text-sm hover:bg-slate-50"
                  >
                    View Catalog
                    <span className="btn-hover-bg bg-slate-100"></span>
                  </Link>
                </div>
              </div>
            )}

          </form>
        </div>
      </section>
    </div>
  );
}
