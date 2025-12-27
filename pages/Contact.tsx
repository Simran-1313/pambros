
import React from 'react';
import { Mail, Phone, MapPin, MessageSquare, ShieldCheck, Clock } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <main className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 tracking-tight">How Can We <br/> <span className="text-[#4bd0ef]">Help?</span></h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">Our dedicated Pet Parent Support Team is here for you and your dog. Whether you have a question about a product or your order, we're only a message away.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12 mb-32">
          {[
            { icon: <Mail className="text-[#4bd0ef]" />, title: 'Email Us', info: 'hello@pambros.com', desc: 'Response within 24 hours' },
            { icon: <MessageSquare className="text-[#71c3bd]" />, title: 'Live Chat', info: 'Click bottom right', desc: '9am - 6pm EST' },
            { icon: <Phone className="text-[#ef811a]" />, title: 'Text Us', info: '+1 (800) PAM-BROS', desc: 'Standard rates apply' }
          ].map((card, idx) => (
            <div key={idx} className="p-12 bg-slate-50 rounded-[48px] text-center space-y-4 border border-slate-100 hover:-translate-y-2 transition-all">
              <div className="w-16 h-16 bg-white rounded-2xl mx-auto flex items-center justify-center shadow-sm">{card.icon}</div>
              <h3 className="text-2xl font-black text-slate-900">{card.title}</h3>
              <p className="text-lg font-black text-slate-900">{card.info}</p>
              <p className="text-sm text-slate-400 font-medium">{card.desc}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-center bg-slate-900 rounded-[64px] p-8 md:p-20 text-white">
           <div className="space-y-8">
              <h2 className="text-4xl md:text-6xl font-black leading-tight">Send Us a <br/> Message</h2>
              <div className="space-y-6">
                 <div className="flex items-center gap-4">
                    <div className="bg-[#4bd0ef]/20 p-3 rounded-2xl text-[#4bd0ef]"><Clock size={24} /></div>
                    <p className="text-slate-300 font-medium">Monday - Friday: 9am to 6pm EST</p>
                 </div>
                 <div className="flex items-center gap-4">
                    <div className="bg-[#71c3bd]/20 p-3 rounded-2xl text-[#71c3bd]"><ShieldCheck size={24} /></div>
                    <p className="text-slate-300 font-medium">Average response time: 2 hours</p>
                 </div>
              </div>
           </div>
           <form className="space-y-6 bg-white p-10 rounded-[48px] text-slate-900 shadow-2xl">
              <div className="grid sm:grid-cols-2 gap-6">
                 <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Full Name</label>
                    <input type="text" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-[#4bd0ef] transition-all" />
                 </div>
                 <div className="space-y-2">
                    <label className="text-xs font-black uppercase tracking-widest text-slate-400">Email Address</label>
                    <input type="email" className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-[#4bd0ef] transition-all" />
                 </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Subject</label>
                <select className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-[#4bd0ef] transition-all appearance-none">
                   <option>General Inquiry</option>
                   <option>Order Support</option>
                   <option>Wholesale</option>
                   <option>Subscription Help</option>
                </select>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-slate-400">Message</label>
                <textarea rows={4} className="w-full px-6 py-4 rounded-2xl bg-slate-50 border border-slate-100 focus:ring-2 focus:ring-[#4bd0ef] transition-all"></textarea>
              </div>
              <button className="w-full bg-[#4bd0ef] text-white py-5 rounded-2xl font-black text-xl hover:brightness-110 transition-all shadow-xl shadow-[#4bd0ef]/30">
                Send Message
              </button>
           </form>
        </div>
      </div>
    </main>
  );
};
