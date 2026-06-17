'use client';

import React, { useState } from 'react';
import { useEnquiry } from '../context/EnquiryContext';
import { ShoppingBag, CheckCircle2, MessageCircle, Info, PhoneCall } from 'lucide-react';

export default function ProductDetailClient({ product }) {
  const { addItem } = useEnquiry();
  const [activeImgIdx, setActiveImgIdx] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [messageText, setMessageText] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [clientInfo, setClientInfo] = useState({
    name: '',
    email: '',
    phone: '',
    location: ''
  });

  const handleInputChange = (e) => {
    setClientInfo({
      ...clientInfo,
      [e.target.name]: e.target.value
    });
  };

  const handleAddToCart = () => {
    addItem(product, quantity, messageText);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    setIsSuccess(false);

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          client_info: {
            ...clientInfo,
            company: 'N/A'
          },
          items: [
            {
              product_id: product.id,
              product_name: product.name,
              product_type: product.type,
              quantity: quantity,
              notes: messageText
            }
          ]
        })
      });

      if (response.ok) {
        setIsSuccess(true);
        setClientInfo({
          name: '',
          email: '',
          phone: '',
          location: ''
        });
        setMessageText('');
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

  const images = product.images || ['https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=600'];
  const mainImage = images[activeImgIdx] || images[0];

  // Pre-configured WhatsApp text
  const waText = encodeURIComponent(
    `Hello CMO Desk, I am interested in placing an order/quote request for: ${product.name}.\nQuantity: ${quantity}\nNotes: ${messageText || 'None'}`
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 items-start bg-white p-5 sm:p-6 md:p-12 rounded-[2rem] md:rounded-[2.5rem] border border-slate-200/50 shadow-sm">
      
      {/* LEFT COLUMN: Gallery */}
      <div className="lg:col-span-6 space-y-4">
        <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-200/40">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-full object-cover transition-all duration-300"
          />
          {product.badge_label && (
            <span className="absolute top-4 left-4 bg-accent text-primary font-bold text-xs uppercase tracking-widest px-3 py-1.5 rounded-full shadow-md">
              {product.badge_label}
            </span>
          )}
        </div>

        {/* Thumbnails */}
        {images.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-2">
            {images.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIdx(idx)}
                className={`w-20 h-20 rounded-xl overflow-hidden border-2 shrink-0 ${
                  activeImgIdx === idx ? 'border-accent shadow-sm' : 'border-transparent hover:border-slate-300'
                } transition-all`}
              >
                <img src={img} alt={`${product.name} Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* RIGHT COLUMN: Info and Actions */}
      <div className="lg:col-span-6 space-y-6">
        <div>
          <span className="text-accent font-bold text-xs uppercase tracking-widest block mb-2">{product.category}</span>
          <h1 className="font-heading text-3xl md:text-4xl font-extrabold text-primary mb-2 font-heading">{product.name}</h1>
          <p className="text-sm text-slate-500">{product.short_desc}</p>
        </div>

        {/* Price Panel */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 flex flex-col gap-4">
          <div>
            <span className="block text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-1">
              {product.type === 'import' ? 'Estimated Landing Cost' : 'FOB Price (Lagos Port)'}
            </span>
            <span className="font-heading text-3xl font-extrabold text-primary">
              ₦{product.price_ngn?.toLocaleString()}
            </span>
            <span className="text-xs text-slate-400 block mt-1 font-mono font-bold">
              {product.price_unit}
            </span>
          </div>
          <div className="border-t md:border-t-0 md:border-l border-slate-200 pt-4 md:pt-0 md:pl-6">
            <span className="block text-[10px] text-slate-400 font-semibold uppercase tracking-wider mb-1">
              USD Reference Rate
            </span>
            <span className="font-heading text-xl font-bold text-slate-700">
              ${product.price_usd?.toLocaleString()} USD
            </span>
            {product.min_order && (
              <span className="text-[10px] text-accent font-bold block mt-1">
                Min Order Volume: {product.min_order}
              </span>
            )}
          </div>
        </div>

        {/* Quantity and Cart buttons */}
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="flex flex-col">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1.5">Quantity</label>
              <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  -
                </button>
                <input
                  type="number"
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center bg-transparent border-0 font-bold text-primary focus:ring-0 text-sm"
                  min="1"
                />
                <button
                  type="button"
                  onClick={() => setQuantity(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center font-bold text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex-1 flex flex-col justify-end h-full pt-6">
              <button
                onClick={handleAddToCart}
                className="btn-premium w-full text-center bg-primary text-white py-4 rounded-xl font-bold text-sm flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" /> Add to Enquiry Cart
                <span className="btn-hover-bg bg-accent"></span>
              </button>
            </div>
          </div>
        </div>

        {/* Detailed specifications tab */}
        {product.specs && product.specs.length > 0 && (
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold flex items-center gap-1">
              <Info className="w-3.5 h-3.5" /> Technical Specifications
            </h3>
            <div className="border border-slate-200/60 rounded-2xl overflow-hidden text-xs">
              <table className="w-full text-left border-collapse">
                <tbody>
                  {product.specs.map((spec, sidx) => (
                    <tr key={sidx} className={sidx % 2 === 0 ? 'bg-slate-50' : 'bg-white'}>
                      <td className="p-3 font-bold text-primary border-b border-slate-100 w-1/3">{spec.key}</td>
                      <td className="p-3 text-slate-600 border-b border-slate-100">{spec.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Description */}
        <div className="space-y-3 border-t border-slate-100 pt-6">
          <h3 className="text-xs uppercase tracking-widest text-slate-400 font-bold">Product Description</h3>
          <div
            className="text-slate-600 text-sm leading-relaxed prose prose-sm max-w-none"
            dangerouslySetInnerHTML={{ __html: product.full_desc || product.short_desc }}
          />
        </div>

        {/* Live quote form overlay for this specific product */}
        <div className="border-t border-slate-100 pt-8 mt-6">
          <h3 className="font-heading text-lg font-bold text-primary mb-4 font-heading">Submit Instant RFQ for this Product</h3>
          
          {errorMsg && (
            <div className="bg-red-50 text-red-600 text-xs p-3 rounded-lg border border-red-100 mb-4">
              {errorMsg}
            </div>
          )}

          {isSuccess ? (
            <div className="bg-green-50 text-green-700 p-4 rounded-2xl border border-green-100 flex items-center gap-3 text-sm">
              <CheckCircle2 className="w-5 h-5 text-green-600 shrink-0" />
              <span>Quote request submitted! Our trade specialists will follow up in less than 24 hours.</span>
            </div>
          ) : (
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  value={clientInfo.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Your Name *"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-xs"
                />
                <input
                  type="email"
                  name="email"
                  value={clientInfo.email}
                  onChange={handleInputChange}
                  required
                  placeholder="Your Email *"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-xs"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  value={clientInfo.phone}
                  onChange={handleInputChange}
                  required
                  placeholder="Your Phone *"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-xs"
                />
                <input
                  type="text"
                  name="location"
                  value={clientInfo.location}
                  onChange={handleInputChange}
                  required
                  placeholder="Delivery / Port Location *"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-xs"
                />
              </div>

              <textarea
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                placeholder="Include custom specifications, packaging, or delivery timeline requests..."
                rows="3"
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-3 text-slate-900 focus:outline-none focus:ring-2 focus:ring-accent text-xs resize-none"
              />

              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn-premium flex-1 bg-primary text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5"
                >
                  <PhoneCall className="w-3.5 h-3.5" /> {isSubmitting ? 'Submitting...' : 'Submit Quote Request'}
                  <span className="btn-hover-bg bg-secondary"></span>
                </button>
                <a
                  href={`https://wa.me/2348031234567?text=${waText}`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-premium flex-1 bg-[#25D366] text-white py-3 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 hover:shadow-lg"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Trade Desk
                  <span className="btn-hover-bg bg-[#128C7E]"></span>
                </a>
              </div>
            </form>
          )}
        </div>

      </div>

    </div>
  );
}
