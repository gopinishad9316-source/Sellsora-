
import React from 'react';
import { Link } from 'react-router-dom';

interface ProductCardProps {
  product: any;
  onAddToCart: () => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <div className="glass-dark rounded-[32px] overflow-hidden border border-red-900/10 hover:border-red-600/40 transition-all group flex flex-col relative product-card">
      <Link to={`/product/${product.id}`} className="relative aspect-[16/10] overflow-hidden m-2 rounded-[24px] border border-white/5 shadow-inner">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700 ease-out grayscale-[0.8] group-hover:grayscale-0" 
        />
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <div className="bg-black/80 backdrop-blur px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] text-red-500 border border-red-900/20 shadow-lg">
            {product.category}
          </div>
          <div className="bg-red-600/20 backdrop-blur px-3 py-1.5 rounded-xl text-[8px] font-black uppercase tracking-[0.1em] text-red-400 border border-red-500/20 shadow-lg">
             Referral: 15%
          </div>
        </div>
        <div className="absolute bottom-3 right-3">
          <div className="bg-red-600 text-white px-4 py-1.5 rounded-xl text-sm font-black shadow-[0_0_15px_rgba(255,0,51,0.4)]">
            ₹{product.price}
          </div>
        </div>
      </Link>
      
      <div className="px-6 pb-7 pt-2 flex-grow flex flex-col">
        <Link to={`/product/${product.id}`} className="text-xl font-black text-white mb-2 group-hover:text-red-500 transition-colors truncate block tracking-tight">
          {product.name}
        </Link>
        
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-1.5">
            <svg className="w-4 h-4 text-red-500 fill-current shadow-[0_0_10px_rgba(255,0,51,0.3)]" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
            <span className="text-xs font-black text-slate-200">{product.rating}</span>
            <span className="text-slate-700 text-[10px] uppercase font-black ml-2">{product.salesCount} Syncs</span>
          </div>
          <div className="flex items-center -space-x-1.5">
            {[1,2].map(i => <img key={i} src={`https://i.pravatar.cc/50?u=${product.id+i}`} className="w-6 h-6 rounded-full border-2 border-red-950" />)}
          </div>
        </div>

        <div className="flex items-center gap-3 mt-auto">
          <button 
            onClick={(e) => { e.preventDefault(); onAddToCart(); }}
            className="flex-grow bg-red-950/20 border border-red-900/30 text-white py-3.5 rounded-[18px] font-black text-xs uppercase tracking-widest hover:bg-red-600 hover:border-red-500 transition-all active:scale-95 shadow-lg group/btn"
          >
            Buy Now
          </button>
          <Link 
            to={`/product/${product.id}`}
            className="p-3.5 rounded-[18px] bg-black border border-red-900/20 text-red-500 hover:text-white transition-all"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
