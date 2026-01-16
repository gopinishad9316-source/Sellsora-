
import React, { useState } from 'react';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

const Products: React.FC<{ products: Product[], addToCart: (p: Product) => void }> = ({ products, addToCart }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCat = activeCategory === 'All' || p.category === activeCategory;
    return matchesSearch && matchesCat;
  });

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 space-y-12">
      <div className="flex flex-col gap-4">
        <h1 className="text-5xl font-black italic tracking-tighter uppercase neon-glow-red text-white">THE REGISTRY</h1>
        <p className="text-slate-500 font-bold max-w-xl text-sm uppercase tracking-widest">Access high-precision digital components and assets.</p>
      </div>

      <div className="flex flex-col xl:flex-row gap-6">
        <div className="relative flex-grow">
          <input 
            type="text" 
            placeholder="Search Registry..." 
            className="w-full pl-16 pr-8 py-5 rounded-2xl bg-red-950/10 border border-red-900/20 shadow-2xl focus:ring-2 focus:ring-red-600 outline-none transition-all text-white font-black italic"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <svg className="w-6 h-6 text-red-500 absolute left-6 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
        </div>
        
        <div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar">
          {['All', 'Code', 'Design', 'Assets', 'Video', 'Audio'].map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-8 py-5 rounded-xl font-black transition-all whitespace-nowrap border uppercase tracking-widest text-[10px] ${
                activeCategory === cat 
                ? 'bg-red-600 text-white border-red-500 shadow-[0_0_20px_rgba(255,0,51,0.4)]' 
                : 'bg-black text-slate-600 border-red-900/20 hover:border-red-600/30'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
        {filtered.map(product => (
          <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-40 glass-dark rounded-[40px] border-2 border-dashed border-red-900/10">
          <h3 className="text-2xl font-black italic uppercase text-slate-700">No matches found in Registry</h3>
          <button 
            onClick={() => { setSearchTerm(''); setActiveCategory('All'); }}
            className="mt-8 text-red-500 font-black tracking-widest uppercase text-[10px] hover:underline"
          >
            Reset Frequency
          </button>
        </div>
      )}
    </div>
  );
};

export default Products;
