
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Plus, Filter, ChevronDown, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../constants';
import { useCart } from '../context/CartContext';

export const Shop: React.FC<{ category?: string }> = ({ category: propCategory }) => {
  const { category: urlCategory } = useParams();
  const { addToCart } = useCart();
  
  const activeCategory = propCategory || urlCategory || 'All';
  
  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.category === activeCategory || (activeCategory === 'Bundles' && p.isBundle));

  const categories = ['All', 'Mobility', 'Digestion', 'General Health', 'Skin & Coat', 'Cat Care', 'Bundles'];

  return (
    <main className="pt-32 pb-24 bg-white">
      <div className="container mx-auto px-4 md:px-8">
        <header className="mb-16 text-center max-w-3xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tight">
            Shop <span className="text-[#ef811a]">{activeCategory === 'All' ? 'Wellness' : activeCategory}</span>
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed">
            Everything your dog or cat needs to thrive, vet-formulated and delivered to your door.
          </p>
        </header>

        {/* Filters */}
        <div className="flex flex-col md:flex-row items-center justify-between mb-12 gap-6 border-b border-slate-100 pb-8">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar w-full md:w-auto">
            {categories.map(cat => (
              <Link
                key={cat}
                to={cat === 'All' ? '/products' : `/collections/${cat}`}
                className={`px-6 py-2 rounded-full font-black text-xs uppercase tracking-widest transition-all whitespace-nowrap ${
                  activeCategory === cat 
                    ? 'bg-slate-900 text-white shadow-lg' 
                    : 'bg-slate-50 text-slate-400 hover:bg-slate-100'
                }`}
              >
                {cat}
              </Link>
            ))}
          </div>
          <div className="flex items-center gap-4 w-full md:w-auto">
            <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all">
              <Filter size={16} />
              Filter By
            </button>
            <div className="h-4 w-px bg-slate-200"></div>
            <button className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-all">
              Sort: Featured
              <ChevronDown size={16} />
            </button>
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {filteredProducts.map(product => (
            <div key={product.id} className="group flex flex-col h-full">
              <Link 
                to={`/products/${product.id}`} 
                className="relative aspect-[4/5] bg-[#fbfbfb] rounded-[48px] overflow-hidden mb-6 border border-slate-100 group-hover:shadow-2xl group-hover:-translate-y-2 transition-all duration-500 block"
              >
                <img src={product.image} className="w-full h-full object-contain p-12 group-hover:scale-110 transition-transform duration-700" alt={product.name} />
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                  <span className="bg-white/90 backdrop-blur px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-800 shadow-sm border border-slate-100">
                    {product.category}
                  </span>
                  {product.isBundle && (
                    <span className="bg-[#f8d152] px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm">
                      Bundle Savings
                    </span>
                  )}
                </div>
              </Link>
              <div className="px-4 flex-1 flex flex-col">
                <div className="flex items-center gap-1 text-[#f8d152] mb-3">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} size={14} fill="currentColor" />)}
                  <span className="text-[10px] font-black text-slate-400 ml-1">({product.reviewsCount})</span>
                </div>
                <Link to={`/products/${product.id}`}>
                  <h3 className="text-2xl font-black mb-2 hover:text-[#ef811a] transition-colors">{product.name}</h3>
                </Link>
                <p className="text-slate-500 text-sm mb-6 font-medium flex-1">{product.tagline}</p>
                <div className="flex items-center justify-between mt-auto">
                  <div className="flex flex-col">
                    <span className="text-2xl font-black text-slate-900">${product.subscriptionPrice}</span>
                    <span className="text-[10px] font-black text-[#ef811a] uppercase tracking-widest">Subscribe & Save</span>
                  </div>
                  <button 
                    onClick={() => addToCart(product, 1, true)}
                    className="bg-slate-900 text-white p-4 rounded-2xl hover:bg-[#ef811a] transition-all shadow-lg"
                  >
                    <Plus size={20} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Trust Banner */}
        <div className="mt-32 p-12 md:p-20 bg-[#4bd0ef]/10 rounded-[64px] text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#4bd0ef]/20 blur-[100px] rounded-full"></div>
          <Sparkles className="mx-auto text-[#4bd0ef]" size={48} />
          <h2 className="text-4xl md:text-5xl font-black text-slate-900 max-w-2xl mx-auto">Not sure where to start?</h2>
          <p className="text-xl text-slate-600 font-medium max-w-xl mx-auto">Take our 2-minute Pet Health Quiz and get a personalized wellness plan for your furry friend.</p>
          <button className="bg-slate-900 text-white px-10 py-5 rounded-full font-black text-xl hover:bg-[#ef811a] transition-all shadow-xl">
            Start the Health Quiz
          </button>
        </div>
      </div>
    </main>
  );
};
