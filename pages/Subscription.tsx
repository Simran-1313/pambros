
import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Calendar, Gift, RotateCcw, ChevronRight, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

export const Subscription: React.FC = () => {
  return (
    <main className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <div className="inline-flex items-center gap-2 bg-[#ef811a]/10 text-[#ef811a] px-4 py-2 rounded-full font-black text-xs uppercase tracking-[0.2em] mb-8">
            <Gift size={14} />
            The Pambros Family Plan
          </div>
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 leading-tight tracking-tight">Never Miss a <br/> <span className="text-[#ef811a]">Healthy Day.</span></h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">Our subscription program is designed for the modern pet parent. Save money, save time, and ensure your best friend's wellness is never interrupted.</p>
          <div className="pt-10">
            <Link to="/products" className="bg-[#ef811a] text-white px-12 py-6 rounded-full font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-[#ef811a]/30">
              Build Your Plan & Save 20%
            </Link>
          </div>
        </div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
          {[
            { icon: <Zap />, title: '20% Off Forever', desc: 'The biggest discount we offer, locked in for life.' },
            { icon: <Truck />, title: 'Free Priority Shipping', desc: 'Always skip the shipping fee on every single renewal.' },
            { icon: <Calendar />, title: 'Flexible Delivery', desc: 'Swap products, change dates, or skip months with one click.' },
            { icon: <RotateCcw />, title: 'Cancel Anytime', desc: 'No long-term contracts. No stress. You are in control.' }
          ].map((benefit, idx) => (
            <div key={idx} className="p-10 rounded-[48px] bg-slate-50 border border-slate-100 text-center space-y-4 hover:border-[#ef811a]/30 transition-all">
              <div className="w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center text-[#ef811a] shadow-sm">{benefit.icon}</div>
              <h3 className="text-xl font-black text-slate-900">{benefit.title}</h3>
              <p className="text-sm text-slate-500 font-medium leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>

        {/* How it Works Section */}
        <div className="bg-slate-900 rounded-[64px] p-8 md:p-20 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-1/2 h-full bg-[#ef811a]/10 blur-[150px] rounded-full"></div>
          <div className="relative z-10 grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-black leading-tight">3 Steps to <br/> Better Health</h2>
              <div className="space-y-10">
                {[
                  { step: '01', title: 'Select Your Supplements', desc: 'Choose the best products for your dog\'s current needs.' },
                  { step: '02', title: 'Choose Your Frequency', desc: 'Most parents choose 30 days for consistent daily wellness.' },
                  { step: '03', title: 'Enjoy Auto-Delivery', desc: 'Sit back while fresh batches are delivered exactly when you need them.' }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="text-4xl font-black text-[#ef811a] opacity-50">{item.step}</div>
                    <div>
                      <h4 className="text-xl font-black mb-2">{item.title}</h4>
                      <p className="text-slate-400 font-medium">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&q=80&w=800" className="rounded-[48px] shadow-2xl grayscale" alt="Happy Dog" />
              <div className="absolute -bottom-10 -left-10 bg-[#ef811a] p-10 rounded-[32px] shadow-2xl rotate-3">
                 <CheckCircle2 size={48} className="mb-4" />
                 <p className="text-2xl font-black leading-tight italic">"Best decision I ever <br/> made for Daisy!"</p>
              </div>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="py-32 max-w-3xl mx-auto">
          <h2 className="text-4xl font-black text-center mb-16">Subscription FAQs</h2>
          <div className="space-y-6">
            {[
              { q: "Can I swap products between shipments?", a: "Yes! You can easily swap for a different flavor or target a different concern through your dashboard at any time before your next shipment." },
              { q: "Will I get notified before my order ships?", a: "Always. We send an email 3 days before your order is processed so you can make any last-minute adjustments." },
              { q: "What is the 'Free Member Gift'?", a: "Every subscriber gets a high-quality Pambros pet accessory or exclusive sample with their very first subscription box." }
            ].map((faq, idx) => (
              <div key={idx} className="p-8 bg-white border border-slate-100 rounded-[32px] shadow-sm">
                <p className="text-lg font-black text-slate-900 mb-4">{faq.q}</p>
                <p className="text-slate-500 font-medium leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
};
