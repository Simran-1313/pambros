
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Check, Shield, Truck, RotateCcw, Plus, Minus, Info, ChevronRight, PlayCircle, Award, Sparkles } from 'lucide-react';
import { PRODUCTS, COLORS } from '../constants';
import { useCart } from '../context/CartContext';

export const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const product = PRODUCTS.find(p => p.id === id) || PRODUCTS[0];
  const { addToCart } = useCart();
  
  const [quantity, setQuantity] = useState(1);
  const [purchaseType, setPurchaseType] = useState<'one-time' | 'subscribe'>('subscribe');
  const [activeTab, setActiveTab] = useState('benefits');

  const currentPrice = purchaseType === 'subscribe' ? product.subscriptionPrice : product.price;
  const savings = product.price - product.subscriptionPrice;

  return (
    <main className="pt-32 pb-24 bg-white relative">
      <div className="container mx-auto px-4 md:px-8">
        {/* Breadcrumbs */}
        <nav className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-10">
          <Link to="/" className="hover:text-[#ef811a]">Home</Link>
          <ChevronRight size={10} />
          <Link to="/products" className="hover:text-[#ef811a]">Supplements</Link>
          <ChevronRight size={10} />
          <span className="text-slate-900">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-20 mb-24">
          {/* Enhanced Gallery */}
          <div className="space-y-8">
            <div className="aspect-square bg-[#fbfbfb] rounded-[64px] overflow-hidden group relative border border-slate-100 p-12">
              <img src={product.image} className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-700" alt={product.name} />
              <div className="absolute top-8 right-8 bg-[#71c3bd] text-white p-3 rounded-full shadow-lg">
                <Sparkles size={20} />
              </div>
            </div>
            <div className="grid grid-cols-4 gap-6">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="aspect-square bg-[#fbfbfb] rounded-[24px] overflow-hidden cursor-pointer border-2 border-transparent hover:border-[#ef811a] transition-all p-3">
                  <img src={product.image} className="w-full h-full object-contain" />
                </div>
              ))}
            </div>
          </div>

          {/* CRO-Focused Product Info */}
          <div className="space-y-10">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="flex text-[#f8d152]">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest border-l border-slate-200 pl-3">
                  {product.reviewsCount} Verified Reviews
                </span>
              </div>
              <h1 className="text-5xl font-black text-slate-900 mb-4 leading-tight">{product.name}</h1>
              <p className="text-xl text-[#ef811a] font-bold flex items-center gap-2">
                 <Check size={20} strokeWidth={4} />
                 {product.tagline}
              </p>
            </div>

            <p className="text-slate-600 text-lg leading-relaxed font-medium">{product.description}</p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {product.benefits.map((benefit, idx) => (
                <div key={idx} className="flex items-center gap-3 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                  <div className="bg-[#71c3bd] text-white p-1 rounded-full">
                    <Check size={12} strokeWidth={4} />
                  </div>
                  <span className="text-sm font-black text-slate-700">{benefit}</span>
                </div>
              ))}
            </div>

            {/* Selection UI */}
            <div className="space-y-4">
              <div 
                onClick={() => setPurchaseType('subscribe')}
                className={`p-8 rounded-[32px] border-2 cursor-pointer transition-all flex items-center justify-between relative overflow-hidden group ${
                  purchaseType === 'subscribe' ? 'border-[#ef811a] bg-[#ef811a]/5' : 'border-slate-100 hover:border-slate-300'
                }`}
              >
                {purchaseType === 'subscribe' && <div className="absolute top-0 right-0 bg-[#ef811a] text-white text-[10px] font-black px-4 py-1.5 rounded-bl-2xl uppercase tracking-widest">Most Popular</div>}
                <div className="flex items-center gap-6">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    purchaseType === 'subscribe' ? 'border-[#ef811a] bg-[#ef811a]' : 'border-slate-300'
                  }`}>
                    {purchaseType === 'subscribe' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                  <div>
                    <p className="text-xl font-black text-slate-900">Subscribe & Save 20%</p>
                    <p className="text-sm text-slate-500 font-medium">Free Priority Shipping + Gift</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-black text-slate-900">${product.subscriptionPrice}</span>
                  <p className="text-xs font-black text-green-600 uppercase tracking-widest">Save ${savings.toFixed(2)}</p>
                </div>
              </div>

              <div 
                onClick={() => setPurchaseType('one-time')}
                className={`p-8 rounded-[32px] border-2 cursor-pointer transition-all flex items-center justify-between ${
                  purchaseType === 'one-time' ? 'border-[#ef811a] bg-[#ef811a]/5' : 'border-slate-100 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center gap-6">
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                    purchaseType === 'one-time' ? 'border-[#ef811a] bg-[#ef811a]' : 'border-slate-300'
                  }`}>
                    {purchaseType === 'one-time' && <div className="w-2 h-2 bg-white rounded-full"></div>}
                  </div>
                  <p className="text-xl font-black text-slate-900">One-Time Purchase</p>
                </div>
                <span className="text-2xl font-black text-slate-900">${product.price}</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 pt-4">
              <div className="flex items-center bg-[#f3f7f8] rounded-[24px] p-2 border border-slate-100">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="p-4 hover:bg-white rounded-2xl transition-all"><Minus size={20} /></button>
                <span className="w-12 text-center font-black text-xl">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="p-4 hover:bg-white rounded-2xl transition-all"><Plus size={20} /></button>
              </div>
              <button 
                onClick={() => addToCart(product, quantity, purchaseType === 'subscribe')}
                className="flex-1 bg-[#ef811a] text-white py-6 rounded-[24px] font-black text-2xl hover:scale-105 transition-all shadow-2xl shadow-[#ef811a]/30"
              >
                Add to Cart &middot; ${(currentPrice * quantity).toFixed(2)}
              </button>
            </div>

            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-100">
              {[
                { icon: <Truck size={24} className="text-[#4bd0ef]" />, label: 'Fast Free Shipping' },
                { icon: <Shield size={24} className="text-[#71c3bd]" />, label: 'NASC Certified' },
                { icon: <RotateCcw size={24} className="text-[#f8d152]" />, label: '60-Day Guarantee' }
              ].map((item, idx) => (
                <div key={idx} className="flex flex-col items-center gap-3 text-center">
                  <div className="bg-slate-50 p-4 rounded-2xl">{item.icon}</div>
                  <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabbed Content */}
        <div className="pt-24 border-t border-slate-100">
           {/* (Previous tab content logic remains, but with updated styling for readability) */}
           <div className="flex gap-12 border-b border-slate-100 mb-16 overflow-x-auto no-scrollbar">
            {['benefits', 'ingredients', 'usage', 'faq'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-6 text-sm font-black uppercase tracking-[0.25em] transition-all relative ${
                  activeTab === tab ? 'text-slate-900' : 'text-slate-400 hover:text-slate-600'
                }`}
              >
                {tab}
                {activeTab === tab && <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-[#ef811a] rounded-full"></div>}
              </button>
            ))}
          </div>
          
          <div className="max-w-4xl mx-auto">
             {/* Content logic from previous file but with Plus Jakarta styling */}
             {activeTab === 'benefits' && (
                <div className="grid md:grid-cols-2 gap-16 items-center">
                   <div className="space-y-6">
                      <h3 className="text-4xl font-black">Scientifically Formulated for <span className="text-[#71c3bd]">Longevity.</span></h3>
                      <p className="text-slate-600 text-lg font-medium leading-relaxed">Unlike standard treats, Pambros active chews target the cellular level. Our formula helps rebuild worn cartilage and encourages the production of natural synovial fluid for pain-free movement.</p>
                      <ul className="space-y-4">
                        {product.benefits.map((b, i) => (
                          <li key={i} className="flex items-center gap-3 font-bold text-slate-800">
                            <div className="w-2 h-2 rounded-full bg-[#ef811a]"></div>
                            {b}
                          </li>
                        ))}
                      </ul>
                   </div>
                   <div className="bg-[#f3f7f8] p-4 rounded-[48px]">
                      <img src="https://images.unsplash.com/photo-1544568100-847a948585b9?auto=format&fit=crop&q=80&w=800" className="rounded-[40px] shadow-lg" alt="Science" />
                   </div>
                </div>
             )}
             
             {activeTab === 'ingredients' && (
                <div className="space-y-12">
                   <div className="grid sm:grid-cols-2 gap-8">
                      {product.ingredients.map((ing, idx) => (
                        <div key={idx} className="p-10 bg-slate-50 rounded-[40px] border border-slate-100 hover:border-[#71c3bd] transition-all group">
                           <h4 className="text-2xl font-black text-slate-900 mb-2">{ing.name}</h4>
                           <p className="text-[#71c3bd] font-black text-xs uppercase tracking-widest mb-4">{ing.amount}</p>
                           <p className="text-slate-500 font-medium leading-relaxed">{ing.benefit}</p>
                        </div>
                      ))}
                   </div>
                   <div className="bg-slate-900 text-white p-12 rounded-[48px] flex flex-col md:flex-row items-center gap-10">
                      <Award size={64} className="text-[#f8d152] flex-shrink-0" />
                      <div>
                        <p className="text-2xl font-black mb-2">Our "No Nasty" Guarantee</p>
                        <p className="text-slate-400 font-medium leading-relaxed">We never use corn, wheat, soy, artificial colors or synthetic flavors. Everything in this jar is chosen for your dog's long-term health, not for cost-savings.</p>
                      </div>
                   </div>
                </div>
             )}

             {activeTab === 'usage' && (
                <div className="bg-white border-2 border-slate-100 rounded-[64px] p-12 md:p-20 text-center space-y-10">
                   <h3 className="text-4xl font-black">Daily Dosage Guide</h3>
                   <div className="grid md:grid-cols-3 gap-10">
                      {[
                        { weight: 'Under 25 lbs', dose: '1 Chew' },
                        { weight: '25 - 75 lbs', dose: '2 Chews' },
                        { weight: 'Over 75 lbs', dose: '3 Chews' }
                      ].map((item, idx) => (
                        <div key={idx} className="space-y-4">
                           <div className="w-16 h-16 bg-[#f3f7f8] rounded-2xl mx-auto flex items-center justify-center font-black text-2xl text-[#ef811a]">{idx + 1}</div>
                           <p className="text-xl font-black">{item.weight}</p>
                           <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">{item.dose} Daily</p>
                        </div>
                      ))}
                   </div>
                </div>
             )}

             {activeTab === 'faq' && (
                <div className="space-y-6">
                   {[
                    { q: "How soon will I see results?", a: "Most pet parents report a visible difference in energy and mobility within 2-4 weeks of consistent daily use." },
                    { q: "Are these soft enough for old dogs?", a: "Yes! Our chews are 'Soft-Bite' technology, specifically designed for aging teeth and sensitive gums." },
                    { q: "Can I cancel my subscription?", a: "Absolutely. You can skip, pause, or cancel your subscription at any time through our easy-to-use customer portal." }
                   ].map((item, idx) => (
                    <div key={idx} className="p-8 bg-slate-50 rounded-[32px] border border-slate-100 hover:border-slate-200 transition-all">
                       <p className="text-xl font-black text-slate-900 mb-4">{item.q}</p>
                       <p className="text-slate-600 font-medium leading-relaxed">{item.a}</p>
                    </div>
                   ))}
                </div>
             )}
          </div>
        </div>
      </div>

      {/* Sticky Mobile Add to Cart */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 p-4 z-[80] shadow-[0_-10px_20px_-5px_rgba(0,0,0,0.1)] flex items-center justify-between gap-4">
         <div>
            <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Total</p>
            <p className="text-xl font-black text-[#ef811a]">${(currentPrice * quantity).toFixed(2)}</p>
         </div>
         <button 
           onClick={() => addToCart(product, quantity, purchaseType === 'subscribe')}
           className="flex-1 bg-[#ef811a] text-white py-4 rounded-2xl font-black uppercase tracking-widest text-sm shadow-lg"
         >
           Add to Cart
         </button>
      </div>
    </main>
  );
};
