
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ShieldCheck, Zap, Heart, CheckCircle2, Star, Sparkles, Play, Award, ArrowRight, Plus, Minus, MessageCircle } from 'lucide-react';
import { PRODUCTS, REVIEWS, HOME_FAQS, COLORS } from '../constants';
import { useCart } from '../context/CartContext';

export const Home: React.FC = () => {
  const { addToCart } = useCart();
  const bundles = PRODUCTS.filter(p => p.isBundle);
  const bestSellers = PRODUCTS.filter(p => !p.isBundle);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main>
      {/* Premium Hero Section - Dog & Cat Focused */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-[#f3f7f8]">
        <div className="absolute inset-0 z-0 opacity-40">
           <img 
            src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&q=80&w=1920" 
            className="w-full h-full object-cover" 
            alt="Dog and Cat Wellness" 
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#f3f7f8] via-transparent to-transparent"></div>

        <div className="container mx-auto px-4 md:px-8 relative z-10">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-3 bg-white/80 backdrop-blur px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-[0.2em] text-slate-800 shadow-sm border border-slate-100">
              <Award size={14} className="text-[#ef811a]" />
              Winner: Best Pet Wellness Brand 2024
            </div>
            <h1 className="text-5xl md:text-8xl font-black text-slate-900 leading-[0.95] tracking-tight">
              Unlock Your <br /> Pet's <span className="text-[#ef811a]">Prime.</span>
            </h1>
            <p className="text-lg md:text-2xl text-slate-600 leading-relaxed max-w-xl font-medium">
              Vet-approved, science-backed supplements for <span className="text-slate-900 underline decoration-[#4bd0ef]">Dogs & Cats</span> designed to help them feel 2 years younger in 30 days.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Link 
                to="/products" 
                className="bg-[#ef811a] text-white px-12 py-6 rounded-full font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-[#ef811a]/30 flex items-center justify-center gap-3"
              >
                Shop Supplements
                <ArrowRight size={22} />
              </Link>
              <Link 
                to="/subscription" 
                className="bg-white text-slate-900 px-10 py-6 rounded-full font-black text-xl hover:bg-slate-50 transition-all flex items-center justify-center gap-3 border border-slate-200"
              >
                Save 20% Now
              </Link>
            </div>
            <div className="flex items-center gap-10 pt-10">
              <div className="flex flex-col gap-1">
                <div className="flex text-[#f8d152]">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={18} fill="currentColor" />)}
                </div>
                <p className="text-xs font-black text-slate-400 uppercase tracking-widest">10,000+ 5-Star Reviews</p>
              </div>
              <div className="h-10 w-px bg-slate-200"></div>
              <div className="flex items-center gap-3">
                 <ShieldCheck className="text-[#71c3bd]" size={32} />
                 <p className="text-xs font-black text-slate-400 uppercase tracking-widest leading-tight">NASC Certified<br/>Quality</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products (Shop by Concern) */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Targeted Support for <span className="text-[#4bd0ef]">Every Pet</span></h2>
              <p className="text-slate-500 text-lg font-medium">From puppy growth to senior cat comfort, our multi-species formulas are tailored for every stage of their journey.</p>
            </div>
            <Link to="/products" className="bg-[#ef811a]/10 text-[#ef811a] px-8 py-4 rounded-full font-black text-sm uppercase tracking-widest hover:bg-[#ef811a] hover:text-white transition-all">
              See All
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {bestSellers.map(product => (
              <div key={product.id} className="group cursor-pointer">
                <Link to={`/products/${product.id}`} className="block relative aspect-[4/5] bg-[#fbfbfb] rounded-[48px] overflow-hidden mb-6 border border-slate-100 group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500">
                  <img src={product.image} className="w-full h-full object-contain p-10 group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                  <div className="absolute top-6 left-6 flex flex-col gap-2">
                    <span className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-800 shadow-sm border border-slate-100">
                      {product.category}
                    </span>
                  </div>
                </Link>
                <div className="px-4">
                  <div className="flex items-center gap-1 text-[#f8d152] mb-3">
                    {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                    <span className="text-[10px] font-black text-slate-400 ml-1">({product.reviewsCount})</span>
                  </div>
                  <h3 className="text-2xl font-black mb-2">{product.name}</h3>
                  <p className="text-slate-500 text-sm mb-6 font-medium">{product.tagline}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex flex-col">
                      <span className="text-2xl font-black text-[#ef811a]">${product.subscriptionPrice}</span>
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subscriber Price</span>
                    </div>
                    <button 
                      onClick={() => addToCart(product, 1, true)}
                      className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-[#ef811a] transition-all"
                    >
                      <Plus size={20} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Split Video Section */}
      <section className="py-24 bg-white border-y border-slate-100">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Video Side */}
            <div className="w-full lg:w-1/2 relative rounded-[48px] overflow-hidden aspect-video bg-slate-900 shadow-2xl group">
              <img 
                src="https://images.unsplash.com/photo-1533733358354-221a96e01599?auto=format&fit=crop&q=80&w=1200" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700" 
                alt="Happy Cat and Dog" 
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <button className="w-24 h-24 bg-white/20 backdrop-blur rounded-full flex items-center justify-center hover:bg-[#ef811a] hover:scale-110 transition-all group/btn shadow-xl border border-white/30">
                  <Play size={32} className="text-white fill-current ml-1" />
                </button>
              </div>
              <div className="absolute bottom-8 left-8 bg-black/40 backdrop-blur px-6 py-3 rounded-2xl text-white">
                <p className="text-xs font-black uppercase tracking-widest opacity-80 mb-1">Our Mission</p>
                <p className="font-bold">Because Every Tail—and Whisker—Deserves to Wag</p>
              </div>
            </div>
            
            {/* Content Side */}
            <div className="w-full lg:w-1/2 space-y-8">
              <div className="bg-[#4bd0ef]/10 text-[#4bd0ef] inline-flex items-center gap-2 px-4 py-2 rounded-full font-black text-xs uppercase tracking-widest">
                <MessageCircle size={14} />
                Real Impact
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-tight">Better <span className="text-[#ef811a]">Quality of Life</span> for All.</h2>
              <p className="text-xl text-slate-600 font-medium leading-relaxed">
                Watch how Pambros helps both dogs and cats live their best lives. From senior felines regaining their jump to active pups staying strong, we're here for every step of the journey.
              </p>
              <div className="space-y-4">
                {['Multi-Species Formulas', 'Sustainably Sourced Ingredients', 'Visible Results in 30 Days'].map((item, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <CheckCircle2 className="text-[#71c3bd]" size={20} />
                    <span className="font-bold text-slate-800">{item}</span>
                  </div>
                ))}
              </div>
              <Link to="/about" className="inline-flex items-center gap-3 bg-slate-900 text-white px-10 py-5 rounded-full font-black text-lg hover:bg-[#ef811a] transition-all shadow-xl">
                Our Story
                <ArrowRight size={20} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Section on Home */}
      <section className="py-24 bg-[#fbfbfb]">
        <div className="container mx-auto px-4 md:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Loved by <span className="text-[#f8d152]">Paws</span> Everywhere</h2>
            <p className="text-slate-500 font-medium">Join 50,000+ pet parents who have transformed their furry family's wellness with Pambros.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {REVIEWS.map(review => (
              <div key={review.id} className="bg-white p-8 rounded-[40px] shadow-sm border border-slate-100 flex flex-col hover:shadow-xl transition-all">
                <div className="flex text-[#f8d152] mb-4">
                  {[1,2,3,4,5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-slate-700 font-medium italic mb-6 flex-1">"{review.text}"</p>
                <div className="flex items-center gap-3 pt-6 border-t border-slate-50">
                  <div className="w-10 h-10 bg-[#ef811a]/10 rounded-full flex items-center justify-center font-black text-[#ef811a]">{review.author[0]}</div>
                  <div>
                    <p className="font-bold text-sm text-slate-900">{review.author}</p>
                    <p className="text-[10px] font-black text-[#71c3bd] uppercase">Verified Parent of {review.petName}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link to="/reviews" className="text-[#ef811a] font-black uppercase tracking-widest text-sm hover:underline">Read All 10,000+ Reviews</Link>
          </div>
        </div>
      </section>

      {/* FAQ Section on Home */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 md:px-8 max-w-4xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-4">Common Questions</h2>
            <p className="text-slate-500 font-medium">Everything you need to know about Pambros wellness for your dog and cat.</p>
          </div>
          <div className="space-y-4">
            {HOME_FAQS.map((faq, idx) => (
              <div key={idx} className="border border-slate-100 rounded-[32px] overflow-hidden">
                <button 
                  onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                  className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-slate-50 transition-all"
                >
                  <span className="text-lg font-black text-slate-900">{faq.q}</span>
                  {openFaq === idx ? <Minus className="text-[#ef811a]" /> : <Plus className="text-[#ef811a]" />}
                </button>
                {openFaq === idx && (
                  <div className="px-8 pb-8 text-slate-600 font-medium leading-relaxed animate-fade-in-up">
                    {faq.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bundle & Save Section */}
      <section className="py-24 bg-[#ef811a]/5">
        <div className="container mx-auto px-4 md:px-8">
          <div className="bg-white rounded-[64px] p-8 md:p-20 shadow-xl border border-slate-100 flex flex-col lg:flex-row gap-16 items-center">
            <div className="flex-1 space-y-8">
              <div className="bg-[#f8d152]/20 text-[#f8d152] inline-block px-4 py-2 rounded-full font-black text-[10px] uppercase tracking-widest border border-[#f8d152]/30">
                Most Value
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1]">Bundle & Save <br/><span className="text-[#ef811a]">Up to 25%</span></h2>
              <p className="text-lg text-slate-600 font-medium">Give your pet the 360° wellness they deserve. Our expert-curated bundles target multiple systems at once for faster, more visible results for both cats and dogs.</p>
              
              <ul className="space-y-4">
                {['Complete Senior Support', 'Faster Physical Recovery', 'Save $20+ per order', 'Free Priority Shipping'].map((item, idx) => (
                  <li key={idx} className="flex items-center gap-3">
                    <div className="bg-[#71c3bd] text-white p-1 rounded-full">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="font-bold text-slate-700">{item}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-4">
                 <Link to="/products" className="inline-block bg-[#ef811a] text-white px-10 py-5 rounded-full font-black text-xl hover:brightness-110 transition-all shadow-xl shadow-[#ef811a]/20">
                   Shop All Bundles
                 </Link>
              </div>
            </div>
            
            <div className="flex-1 w-full">
              {bundles.map(bundle => (
                <div key={bundle.id} className="bg-[#f3f7f8] rounded-[48px] p-8 relative overflow-hidden group">
                  <div className="absolute top-0 right-0 bg-[#f8d152] px-6 py-2 rounded-bl-[24px] font-black text-xs uppercase tracking-widest text-slate-900">
                    Best Seller
                  </div>
                  <div className="flex flex-col md:flex-row items-center gap-8">
                    <img src={bundle.image} className="w-48 h-48 object-contain group-hover:scale-110 transition-transform duration-500" alt={bundle.name} />
                    <div className="flex-1 text-center md:text-left">
                      <h3 className="text-2xl font-black mb-2">{bundle.name}</h3>
                      <div className="flex items-center justify-center md:justify-start gap-4 mb-6">
                        <span className="text-slate-400 line-through font-bold text-lg">${bundle.price}</span>
                        <span className="text-3xl font-black text-[#ef811a]">${bundle.subscriptionPrice}</span>
                      </div>
                      <button 
                        onClick={() => addToCart(bundle, 1, true)}
                        className="w-full bg-slate-900 text-white py-4 rounded-2xl font-black hover:bg-[#ef811a] transition-all flex items-center justify-center gap-2"
                      >
                        Add Bundle to Cart
                        <ChevronRight size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subscription Call to Action */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-[#ef811a]/10 blur-[120px] rounded-full"></div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-4xl md:text-7xl font-black leading-tight">Join the <span className="text-[#ef811a]">Pambros Family</span></h2>
            <p className="text-xl md:text-2xl text-slate-300 font-medium opacity-80 leading-relaxed">
              Never miss a day of wellness. Get 20% off every order, free shipping, and a free gift in your first box.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/products" className="bg-[#ef811a] text-white px-12 py-6 rounded-full font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-[#ef811a]/40">
                Choose Your Supplement
              </Link>
              <div className="flex items-center gap-2 text-slate-400 font-bold uppercase tracking-widest text-xs">
                <CheckCircle2 size={16} className="text-[#71c3bd]" />
                Cancel Anytime
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
