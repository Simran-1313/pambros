
import React from 'react';
import { Star, CheckCircle, Search, ThumbsUp, Sparkles } from 'lucide-react';
import { REVIEWS } from '../constants';

export const ReviewsPage: React.FC = () => {
  return (
    <main className="pt-32 pb-24 bg-[#fbfbfb]">
      <div className="container mx-auto px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center mb-24">
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 tracking-tight">The <span className="text-[#f8d152]">Reviews</span> Are In.</h1>
          <div className="flex flex-col md:flex-row items-center justify-center gap-10">
            <div className="text-center">
              <p className="text-6xl font-black text-slate-900">4.9</p>
              <div className="flex text-[#f8d152] my-2">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} size={24} fill="currentColor" />)}
              </div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Average Rating</p>
            </div>
            <div className="h-20 w-px bg-slate-200 hidden md:block"></div>
            <div className="text-center">
              <p className="text-6xl font-black text-slate-900">10k+</p>
              <div className="flex text-[#71c3bd] my-2 items-center justify-center gap-2">
                 <CheckCircle size={24} />
                 <span className="font-black">Verified Paws</span>
              </div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Happy Pet Parents</p>
            </div>
          </div>
        </div>

        {/* Filter / Search */}
        <div className="max-w-5xl mx-auto mb-16 flex flex-col md:flex-row gap-6">
           <div className="relative flex-1">
              <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-slate-300" size={20} />
              <input type="text" placeholder="Search reviews (e.g. 'limping', 'shedding')" className="w-full pl-14 pr-6 py-5 rounded-full border border-slate-100 bg-white shadow-sm focus:ring-2 focus:ring-[#f8d152] transition-all font-medium" />
           </div>
           <div className="flex gap-4">
              <button className="bg-white px-8 py-5 rounded-full border border-slate-100 shadow-sm font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">Most Recent</button>
              <button className="bg-white px-8 py-5 rounded-full border border-slate-100 shadow-sm font-black text-xs uppercase tracking-widest hover:bg-slate-50 transition-all">With Photos</button>
           </div>
        </div>

        {/* Reviews Masonry-ish Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...REVIEWS, ...REVIEWS, ...REVIEWS].map((review, idx) => (
            <div key={`${review.id}-${idx}`} className="p-10 bg-white rounded-[48px] border border-slate-100 shadow-sm hover:shadow-xl transition-all space-y-6 flex flex-col">
              <div className="flex items-center justify-between">
                <div className="flex text-[#f8d152]">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{review.date}</span>
              </div>
              <p className="text-lg text-slate-700 font-medium italic leading-relaxed flex-1">"{review.text}"</p>
              <div className="flex items-center justify-between border-t border-slate-50 pt-6">
                 <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#ef811a]/10 rounded-full flex items-center justify-center font-black text-[#ef811a]">
                       {review.author[0]}
                    </div>
                    <div>
                       <p className="font-black text-slate-900">{review.author}</p>
                       <p className="text-[10px] font-black text-[#71c3bd] uppercase tracking-widest">Verified Parent of {review.petName}</p>
                    </div>
                 </div>
                 <button className="text-slate-300 hover:text-slate-900 transition-all">
                    <ThumbsUp size={18} />
                 </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
           <button className="bg-slate-900 text-white px-10 py-5 rounded-full font-black text-xl hover:bg-[#ef811a] transition-all shadow-xl">
             Load More Reviews
           </button>
        </div>
      </div>
    </main>
  );
};
