
import React from 'react';
import { ShieldCheck, Atom, FlaskConical, Microscope, Zap, Heart, CheckCircle } from 'lucide-react';

export const Science: React.FC = () => {
  return (
    <main className="pt-32 pb-24 bg-[#fbfbfb]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <div className="inline-flex items-center gap-2 bg-[#71c3bd]/10 text-[#71c3bd] px-4 py-2 rounded-full font-black text-xs uppercase tracking-[0.2em] mb-6">
            <Microscope size={14} />
            The Pambros Standard
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 leading-tight">Evidence-Based <span className="text-[#71c3bd]">Wellness.</span></h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">We don't follow trends. We follow peer-reviewed clinical data. Discover how our unique production process ensures maximum bioavailability for your pet.</p>
        </div>

        {/* Clinical Focus */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-32">
          <div className="space-y-8">
            <h2 className="text-4xl font-black text-slate-900">Why Bioavailability Matters</h2>
            <p className="text-lg text-slate-600 leading-relaxed font-medium">Most pet supplements are high-heat processed, which destroys up to 60% of the active enzymes before they even reach the jar. At Pambros, we use a proprietary <strong>Cold-Press Extraction</strong> technique.</p>
            
            <div className="space-y-6">
              {[
                { icon: <FlaskConical className="text-[#ef811a]" />, title: '0% Thermal Degradation', desc: 'No heat is used during the manufacturing process, keeping vitamins alive.' },
                { icon: <Atom className="text-[#4bd0ef]" />, title: 'Molecular Precision', desc: 'Our active ingredients are ground to 500 microns for optimal gut absorption.' },
                { icon: <Zap className="text-[#f8d152]" />, title: 'Rapid Response', desc: 'Visible improvements in mobility often occur in as little as 14 days.' }
              ].map((item, idx) => (
                <div key={idx} className="flex gap-4 p-6 bg-white rounded-3xl border border-slate-100 shadow-sm">
                  <div className="p-3 bg-slate-50 rounded-2xl h-fit">{item.icon}</div>
                  <div>
                    <h4 className="text-lg font-black text-slate-900 mb-1">{item.title}</h4>
                    <p className="text-sm text-slate-500 font-medium">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
             <img src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800" className="rounded-[64px] shadow-2xl" alt="Lab Research" />
             <div className="absolute -bottom-10 -left-10 bg-[#slate-900] bg-slate-900 text-white p-10 rounded-[48px] shadow-2xl">
                <p className="text-xs font-black uppercase tracking-widest opacity-60 mb-2">Purity Guarantee</p>
                <p className="text-2xl font-black">Third-Party <br/>Lab Tested</p>
             </div>
          </div>
        </div>

        {/* Ingredient Spotlight */}
        <div className="bg-white rounded-[64px] p-8 md:p-20 shadow-xl border border-slate-100">
           <div className="text-center mb-16">
              <h2 className="text-4xl font-black mb-4">The Active Ingredients</h2>
              <p className="text-slate-500 font-medium">Every Pambros chew is packed with high-concentration actives.</p>
           </div>
           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { name: 'Glucosamine HCl', source: 'Shellfish Free', benefit: 'Joint Lubrication' },
                { name: 'Chondroitin', source: 'Bovine', benefit: 'Cartilage Repair' },
                { name: 'Organic Flaxseed', source: 'Plant Based', benefit: 'Healthy Inflammation' },
                { name: 'Probiotic Strains', source: '6 Strains', benefit: 'Gut Immunity' }
              ].map((ing, idx) => (
                <div key={idx} className="p-8 rounded-3xl bg-[#f3f7f8] text-center border border-slate-100 hover:border-[#71c3bd] transition-all">
                   <div className="w-12 h-12 bg-white rounded-2xl mx-auto mb-6 flex items-center justify-center text-[#71c3bd]">
                      <CheckCircle size={24} />
                   </div>
                   <h4 className="text-xl font-black mb-2">{ing.name}</h4>
                   <p className="text-xs font-black text-[#71c3bd] uppercase tracking-widest mb-4">{ing.source}</p>
                   <p className="text-sm text-slate-500 font-medium leading-relaxed">{ing.benefit}</p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </main>
  );
};
