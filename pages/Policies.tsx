
import React, { useState } from 'react';
import { Shield, Truck, RotateCcw, Lock } from 'lucide-react';

export const Policies: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'shipping' | 'returns' | 'privacy'>('shipping');

  const policyContent = {
    shipping: {
      title: "Shipping Policy",
      icon: <Truck size={48} className="text-[#4bd0ef]" />,
      content: (
        <div className="space-y-6 text-slate-600 font-medium">
          <p>We pride ourselves on getting your supplements to you as fast as possible. After all, your dog is waiting!</p>
          <ul className="list-disc pl-6 space-y-4">
            <li><strong>Free Shipping:</strong> All subscription orders and one-time orders over $50 qualify for Free Standard Shipping within the continental US.</li>
            <li><strong>Processing Time:</strong> Most orders placed before 2pm EST are processed and shipped the same business day.</li>
            <li><strong>Delivery Estimates:</strong> Standard shipping typically takes 3-5 business days. Priority shipping (1-3 days) is available at checkout.</li>
          </ul>
        </div>
      )
    },
    returns: {
      title: "Pambros 60-Day Guarantee",
      icon: <RotateCcw size={48} className="text-[#ef811a]" />,
      content: (
        <div className="space-y-6 text-slate-600 font-medium">
          <p>We believe in our products so much that we offer an industry-leading 100% money-back guarantee.</p>
          <p>If you don't see a visible improvement in your dog's wellness within 60 days, simply contact our support team. We'll refund your entire purchase—no questions asked, and no need to return the empty jar.</p>
          <p>We want your risk to be zero, and your dog's benefit to be maximum.</p>
        </div>
      )
    },
    privacy: {
      title: "Privacy & Security",
      icon: <Shield size={48} className="text-[#71c3bd]" />,
      content: (
        <div className="space-y-6 text-slate-600 font-medium">
          <p>Your trust is our most valuable asset. We use bank-grade encryption to protect your data.</p>
          <ul className="list-disc pl-6 space-y-4">
            <li><strong>Data Protection:</strong> We never sell your or your pet's data to third parties.</li>
            <li><strong>Secure Payments:</strong> All transactions are processed via Shopify Payments, ensuring the highest level of PCI compliance.</li>
            <li><strong>Transparency:</strong> We only collect information that helps us provide a better experience for you and your dog.</li>
          </ul>
        </div>
      )
    }
  };

  return (
    <main className="pt-32 pb-24 bg-[#fbfbfb]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-5xl mx-auto">
          <header className="mb-20 text-center">
             <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">Policies & <span className="text-[#71c3bd]">Trust.</span></h1>
             <p className="text-xl text-slate-500 font-medium">Everything you need to know about shopping with Pambros.</p>
          </header>

          <div className="flex flex-col lg:flex-row gap-12">
            {/* Sidebar */}
            <div className="lg:w-1/3 space-y-4">
              {(['shipping', 'returns', 'privacy'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`w-full p-8 rounded-[32px] text-left transition-all border-2 flex items-center justify-between ${
                    activeTab === tab 
                      ? 'bg-white border-slate-900 shadow-xl scale-105' 
                      : 'bg-transparent border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  <span className="font-black uppercase tracking-widest text-xs">{tab} Information</span>
                  <div className={`w-2 h-2 rounded-full ${activeTab === tab ? 'bg-[#ef811a]' : 'bg-slate-200'}`}></div>
                </button>
              ))}
              <div className="p-8 bg-slate-900 rounded-[32px] text-white space-y-4 mt-12">
                 <Lock size={32} className="text-[#f8d152]" />
                 <h4 className="text-xl font-black">Secure Shopping</h4>
                 <p className="text-sm text-slate-400 font-medium">100% PCI Compliant checkout. Your data is encrypted and protected.</p>
              </div>
            </div>

            {/* Content Area */}
            <div className="lg:w-2/3 bg-white rounded-[64px] p-12 md:p-20 shadow-xl border border-slate-100 animate-fade-in">
               <div className="mb-12">{policyContent[activeTab].icon}</div>
               <h2 className="text-4xl font-black text-slate-900 mb-8">{policyContent[activeTab].title}</h2>
               {policyContent[activeTab].content}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
