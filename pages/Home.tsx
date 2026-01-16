
import React from 'react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { Product } from '../types';

const Home: React.FC<{ products: Product[], addToCart: (p: Product) => void }> = ({ products, addToCart }) => {
  const featured = products.slice(0, 3);

  return (
    <div className="space-y-40 pb-40 relative">
      <div className="fixed top-0 left-0 -z-10 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-red-600/10 blur-[200px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[800px] h-[800px] bg-red-900/5 blur-[180px] rounded-full"></div>
      </div>

      <section className="relative pt-32 md:pt-48">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-14 animate-in fade-in slide-in-from-left-10 duration-1000">
            <div className="inline-flex items-center gap-4 px-6 py-2.5 rounded-full bg-red-950/20 border border-red-900/30 text-red-500 text-[11px] font-black tracking-[0.4em] uppercase shadow-inner">
              <span className="h-2 w-2 bg-red-600 rounded-full animate-pulse shadow-[0_0_10px_#ff0033]"></span>
              Sellora Mainnet Active
            </div>
            
            <h1 className="text-8xl md:text-[110px] font-extrabold leading-[0.85] tracking-tighter font-heading text-white">
              DIGI<br />
              <span className="gradient-text-red italic">ASSETS.</span> <br />
              <span className="text-3xl font-light opacity-60 tracking-[0.2em] uppercase">Premium Marketplace</span>
            </h1>
            
            <p className="text-2xl text-slate-400 max-w-xl leading-relaxed font-light font-sans tracking-tight">
              Unlock elite-level digital infrastructure. From neural AI models to high-fidelity code bases, built for the next generation of creators.
            </p>
            
            <div className="flex flex-wrap gap-10 pt-6">
              <Link to="/products" className="neon-btn-red text-white px-16 py-7 rounded-[20px] font-black text-sm uppercase tracking-[0.3em] shadow-2xl">
                Explore The Vault
              </Link>
            </div>
          </div>

          <div className="relative group perspective-2000 hidden lg:block animate-in fade-in slide-in-from-right-10 duration-1000 delay-300">
            <div className="relative glass-dark p-6 rounded-[60px] border border-red-900/20 shadow-[0_40px_100px_rgba(0,0,0,0.8)] rotate-2 group-hover:rotate-0 transition-all duration-700">
              <img 
                src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1600" 
                className="rounded-[40px] w-full aspect-square object-cover opacity-80 group-hover:opacity-100 transition-all shadow-inner" 
                alt="Elite Code Asset" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent rounded-[40px] pointer-events-none"></div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { name: 'Dev Scripts', img: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&q=80&w=600' },
            { name: 'Video VFX', img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=600' },
            { name: 'Neural AI', img: 'https://images.unsplash.com/photo-1675557009875-436f595b189d?auto=format&fit=crop&q=80&w=600' },
            { name: 'Cyber Assets', img: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&q=80&w=600' }
          ].map(cat => (
            <div key={cat.name} className="glass-dark p-1 rounded-[40px] border border-red-900/10 hover:border-red-500/40 transition-all cursor-pointer group shadow-xl overflow-hidden">
               <div className="relative h-40 overflow-hidden rounded-[32px] m-1">
                 <img src={cat.img} className="w-full h-full object-cover grayscale opacity-30 group-hover:grayscale-0 group-hover:opacity-60 transition-all duration-700" alt={cat.name} />
                 <div className="absolute inset-0 flex items-center justify-center">
                   <h3 className="text-2xl font-black text-white font-heading italic uppercase tracking-tighter">{cat.name}</h3>
                 </div>
               </div>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6">
        <div className="flex items-end justify-between mb-24">
          <div className="space-y-3">
            <h2 className="text-6xl font-black italic uppercase tracking-tighter font-heading text-white">Latest Vaults</h2>
            <div className="h-1.5 w-24 bg-red-600 rounded-full shadow-[0_0_15px_#ff0033]"></div>
          </div>
          <Link to="/products" className="text-red-500 font-black uppercase text-[10px] tracking-[0.3em] border-b-2 border-red-900/20 pb-2 hover:border-red-500 transition-all">
            Full Marketplace
          </Link>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {featured.map(product => (
            <ProductCard key={product.id} product={product} onAddToCart={() => addToCart(product)} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
