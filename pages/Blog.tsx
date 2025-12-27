
import React from 'react';
import { Link } from 'react-router-dom';
import { BLOG_POSTS } from '../constants';
import { ArrowRight, Search, Clock, ChevronRight } from 'lucide-react';

export const Blog: React.FC = () => {
  return (
    <main className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <header className="mb-20 text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-8xl font-black text-slate-900 mb-8 tracking-tight">The <span className="text-[#71c3bd]">Wellness</span> Journal</h1>
          <p className="text-xl text-slate-600 font-medium leading-relaxed">Expert tips, vet-backed advice, and heartwarming stories from the Pambros community.</p>
        </header>

        {/* Categories / Search */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-6">
           <div className="flex gap-4 overflow-x-auto no-scrollbar pb-4 md:pb-0">
              {['All Articles', 'Mobility', 'Nutrition', 'General Health', 'Success Stories'].map((cat, i) => (
                <button key={i} className={`px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap ${i === 0 ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}`}>
                   {cat}
                </button>
              ))}
           </div>
           <div className="relative w-full md:w-auto min-w-[300px]">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
              <input type="text" placeholder="Search topics..." className="w-full pl-12 pr-6 py-3 rounded-full border border-slate-100 bg-slate-50 focus:ring-2 focus:ring-[#71c3bd] transition-all" />
           </div>
        </div>

        {/* Featured Post */}
        <div className="mb-24 group cursor-pointer">
           <div className="flex flex-col lg:flex-row gap-12 bg-[#f3f7f8] rounded-[64px] overflow-hidden p-8 md:p-12 items-center hover:shadow-2xl transition-all border border-slate-100">
              <div className="w-full lg:w-1/2 aspect-video rounded-[48px] overflow-hidden shadow-xl">
                 <img src={BLOG_POSTS[0].image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Featured Post" />
              </div>
              <div className="w-full lg:w-1/2 space-y-6">
                 <span className="text-[10px] font-black text-[#71c3bd] uppercase tracking-[0.2em]">{BLOG_POSTS[0].category}</span>
                 <h2 className="text-4xl md:text-5xl font-black text-slate-900 leading-tight">{BLOG_POSTS[0].title}</h2>
                 <p className="text-lg text-slate-600 font-medium leading-relaxed">{BLOG_POSTS[0].excerpt}</p>
                 <div className="flex items-center gap-4 text-slate-400 text-xs font-black uppercase tracking-widest pt-4">
                    <span className="flex items-center gap-2"><Clock size={14}/> 5 Min Read</span>
                    <span>&middot;</span>
                    <span>{BLOG_POSTS[0].date}</span>
                 </div>
                 <button className="flex items-center gap-3 text-slate-900 font-black uppercase tracking-widest text-sm border-b-2 border-slate-900 pb-1 hover:text-[#71c3bd] hover:border-[#71c3bd] transition-all">
                    Read Article
                    <ArrowRight size={18} />
                 </button>
              </div>
           </div>
        </div>

        {/* Post Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
           {BLOG_POSTS.slice(1).concat(BLOG_POSTS).map((post, i) => (
             <div key={i} className="group cursor-pointer">
                <div className="aspect-[4/3] rounded-[40px] overflow-hidden mb-6 relative shadow-lg">
                   <img src={post.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" alt={post.title} />
                   <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[8px] font-black uppercase tracking-widest text-slate-900">
                      {post.category}
                   </div>
                </div>
                <div className="space-y-4 px-4">
                   <h3 className="text-2xl font-black text-slate-900 group-hover:text-[#71c3bd] transition-colors leading-tight">{post.title}</h3>
                   <p className="text-slate-500 font-medium text-sm line-clamp-2">{post.excerpt}</p>
                   <div className="flex items-center justify-between pt-4">
                      <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{post.date}</span>
                      <button className="text-slate-900 hover:text-[#71c3bd] transition-all">
                         <ChevronRight size={24} />
                      </button>
                   </div>
                </div>
             </div>
           ))}
        </div>

        <div className="mt-24 text-center">
           <button className="bg-slate-50 text-slate-400 px-10 py-5 rounded-full font-black text-xs uppercase tracking-[0.2em] border border-slate-100 hover:bg-slate-100 hover:text-slate-900 transition-all">
              Load More Articles
           </button>
        </div>
      </div>
    </main>
  );
};
