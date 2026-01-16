
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Product } from '../types';

const ProductDetail: React.FC<{ addToCart: (p: any) => void }> = ({ addToCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('ds_products');
    if (saved) {
      const allProducts = JSON.parse(saved);
      const found = allProducts.find((p: Product) => p.id === id);
      if (found) {
        setProduct({
          ...found,
          features: ['Instant Access', 'Lifetime Updates', 'VIP Support', 'White-label Ready'],
          reviews: [
            { id: 'r1', user: 'Vikram S.', rating: 5, comment: 'Incredible performance. The best digital asset I have purchased this year.', date: '2 days ago' },
            { id: 'r2', user: 'Ananya R.', rating: 4, comment: 'Stunning visuals. Very easy to customize.', date: '1 week ago' }
          ]
        });
      }
    }
  }, [id]);

  if (!product) return (
    <div className="max-w-7xl mx-auto px-6 py-32 text-center text-white font-black uppercase tracking-widest">
      Scanning Registry for Asset...
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-in fade-in duration-700">
      <div className="mb-10">
        <Link to="/products" className="text-slate-500 font-black text-xs uppercase tracking-widest flex items-center gap-2 hover:text-red-500 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
          Back to Vault
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
        <div className="space-y-8">
          <div className="aspect-[4/3] rounded-[40px] overflow-hidden border border-red-900/10 glass-dark p-2 shadow-2xl relative group">
            <img src={product.image} alt={product.name} className="w-full h-full object-cover rounded-[32px] opacity-80 group-hover:opacity-100 transition-opacity duration-700" />
          </div>
        </div>

        <div className="flex flex-col py-4">
          <div className="mb-6">
             <span className="bg-red-600/10 text-red-500 border border-red-500/20 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-[0.2em]">{product.category}</span>
          </div>
          <h1 className="text-4xl md:text-6xl font-black italic uppercase tracking-tighter text-white mb-6 leading-tight">{product.name}</h1>
          <p className="text-slate-400 text-lg font-medium leading-relaxed mb-10">{product.description}</p>
          
          <div className="mb-12">
            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Registry Price</p>
            <p className="text-5xl font-black text-white italic">₹{product.price.toLocaleString()}</p>
          </div>

          <button 
            onClick={() => { addToCart(product); alert("Asset Locked in Cart"); }}
            className="neon-btn-red w-full py-6 rounded-3xl font-black uppercase text-sm text-white shadow-2xl tracking-[0.2em]"
          >
            Buy License
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
