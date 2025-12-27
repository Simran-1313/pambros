
import React from 'react';
import { Heart, PawPrint, Users, Sparkles } from 'lucide-react';

export const About: React.FC = () => {
  return (
    <main className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center mb-20">
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 tracking-tight">Built for <br/> <span className="text-[#ef811a]">Paws</span>, by Parents.</h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">Pambros was founded with a single mission: to ensure no pet ever has to slow down because of their health. We treat your dogs like family because to us, they are.</p>
        </div>

        <div className="aspect-video w-full bg-slate-100 rounded-[64px] overflow-hidden mb-24 relative shadow-2xl">
           <img src="https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&q=80&w=1920" className="w-full h-full object-cover" alt="Our Story" />
           <div className="absolute inset-0 bg-black/20"></div>
           <div className="absolute bottom-12 left-12 text-white">
              <p className="text-lg font-black uppercase tracking-[0.3em]">Established 2021</p>
           </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 mb-32">
           <div className="space-y-8">
              <h2 className="text-4xl font-black text-slate-900">Our Founder's Story</h2>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                When Cooper, our 9-year-old Golden Retriever, started struggling to get on the couch, we looked for supplements. We found products filled with sugar, corn, and ingredients we couldn't pronounce.
                <br/><br/>
                We knew there was a better way. We spent 18 months working with veterinary nutritionists to develop a clean-label, human-grade alternative. Pambros is the result of that love.
              </p>
              <div className="flex items-center gap-6 p-8 bg-[#ef811a]/5 rounded-[32px] border border-[#ef811a]/10">
                 <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center text-[#ef811a] shadow-sm">
                    <Sparkles size={32} />
                 </div>
                 <div>
                    <p className="text-xl font-black text-slate-900">"The Pambros Promise"</p>
                    <p className="text-slate-500 font-medium italic">Transparency in every jar, love in every chew.</p>
                 </div>
              </div>
           </div>
           <div className="grid grid-cols-2 gap-6">
              {[
                { icon: <Heart size={24} />, title: 'Compassion First', color: 'bg-red-50 text-red-500' },
                { icon: <PawPrint size={24} />, title: 'Pet Centric', color: 'bg-orange-50 text-[#ef811a]' },
                { icon: <Users size={24} />, title: 'Community Led', color: 'bg-blue-50 text-blue-500' },
                { icon: <Sparkles size={24} />, title: 'Always Pure', color: 'bg-teal-50 text-[#71c3bd]' }
              ].map((val, idx) => (
                <div key={idx} className={`p-8 rounded-[40px] flex flex-col items-center justify-center text-center space-y-4 ${val.color} border border-white/50 shadow-sm`}>
                   <div className="p-4 bg-white rounded-2xl shadow-sm">{val.icon}</div>
                   <p className="font-black text-sm uppercase tracking-widest">{val.title}</p>
                </div>
              ))}
           </div>
        </div>
      </div>
    </main>
  );
};
