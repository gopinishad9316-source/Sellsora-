
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Product } from '../types';

const MOCK_SALES = [
  { name: 'Jan', sales: 42000 },
  { name: 'Feb', sales: 31000 },
  { name: 'Mar', sales: 52000 },
  { name: 'Apr', sales: 48000 },
  { name: 'May', sales: 62000 },
  { name: 'Jun', sales: 79000 },
];

const MOCK_AFFILIATES = [
  { id: '1', name: 'Rajesh Kumar', sales: 42, commission: 12840, status: 'Pending Payout' },
  { id: '2', name: 'Priya Sharma', sales: 28, commission: 8560, status: 'Paid' },
  { id: '3', name: 'Arjun Singh', sales: 15, commission: 4210, status: 'Paid' },
];

const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'analytics' | 'products' | 'add' | 'referral'>('analytics');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  
  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('ds_products');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [newProduct, setNewProduct] = useState({
    name: '', 
    price: '', 
    category: 'Code', 
    image: '', 
    description: '', 
    referralPercent: '15'
  });

  const notifyRegistryUpdate = () => {
    window.dispatchEvent(new Event('storage'));
    window.dispatchEvent(new Event('registryUpdate'));
  };

  const handleDeleteProduct = (id: string) => {
    if (window.confirm('Decommission this asset from Sellora Registry?')) {
      const updated = products.filter(p => p.id !== id);
      setProducts(updated);
      localStorage.setItem('ds_products', JSON.stringify(updated));
      notifyRegistryUpdate();
    }
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price || !newProduct.image) {
      alert("Please fill all required fields.");
      return;
    }

    const p: Product = {
      id: 'prod-' + Date.now(),
      name: newProduct.name,
      price: parseFloat(newProduct.price),
      category: newProduct.category,
      image: newProduct.image,
      description: newProduct.description || 'Elite digital component for professional creators.',
      salesCount: 0,
      rating: 5.0
    };

    const updatedProducts = [p, ...products];
    setProducts(updatedProducts);
    localStorage.setItem('ds_products', JSON.stringify(updatedProducts));
    notifyRegistryUpdate();
    
    setNewProduct({ name: '', price: '', category: 'Code', image: '', description: '', referralPercent: '15' });
    setActiveTab('products');
    alert("Asset Injected into Registry Successfully!");
  };

  const menuItems = [
    { id: 'analytics', label: 'Sellora Metrics', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2' },
    { id: 'products', label: 'Inventory Hub', icon: 'M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10' },
    { id: 'add', label: 'Inject Asset', icon: 'M12 4v16m8-8H4' },
    { id: 'referral', label: 'Affiliate HQ', icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857' },
  ];

  return (
    <div className="min-h-screen bg-[#050505] flex text-slate-300">
      <aside className={`fixed lg:static inset-y-0 left-0 w-72 bg-[#0a0505] border-r border-red-900/10 p-8 flex flex-col z-[200] transition-transform duration-300 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div className="flex items-center gap-4 mb-12">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,0,51,0.5)]">
            <span className="text-white font-black italic">S</span>
          </div>
          <h1 className="text-[10px] font-black text-white uppercase tracking-widest">Sellora Master HQ</h1>
        </div>
        <nav className="space-y-2 flex-grow">
          {menuItems.map(item => (
            <button 
              key={item.id}
              onClick={() => { setActiveTab(item.id as any); setIsSidebarOpen(false); }}
              className={`w-full text-left px-5 py-4 rounded-2xl transition-all font-bold text-[11px] uppercase tracking-widest flex items-center gap-4 ${activeTab === item.id ? 'bg-red-600 text-white shadow-lg shadow-red-600/20' : 'text-slate-500 hover:bg-red-900/10 hover:text-red-500'}`}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={item.icon} /></svg>
              {item.label}
            </button>
          ))}
        </nav>
        <div className="pt-8 border-t border-white/5">
          <Link to="/" className="text-[10px] font-black uppercase text-slate-500 hover:text-red-500 transition flex items-center gap-2">
            Exit Terminal
          </Link>
        </div>
      </aside>

      <main className="flex-grow w-full overflow-y-auto max-h-screen p-6 lg:p-12 custom-scrollbar">
        <div className="max-w-6xl mx-auto space-y-12">
          {activeTab === 'analytics' && (
            <div className="space-y-10">
              <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Global Metrics</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="glass-dark p-8 rounded-[32px] border border-red-900/10">
                  <p className="text-slate-600 text-[10px] font-black uppercase mb-4">Registry Items</p>
                  <p className="text-4xl font-black italic text-red-500">{products.length}</p>
                </div>
                <div className="glass-dark p-8 rounded-[32px] border border-red-900/10">
                  <p className="text-slate-600 text-[10px] font-black uppercase mb-4">Total Revenue</p>
                  <p className="text-4xl font-black italic text-emerald-500">₹12,45,250</p>
                </div>
                <div className="glass-dark p-8 rounded-[32px] border border-red-900/10">
                  <p className="text-slate-600 text-[10px] font-black uppercase mb-4">Active Partners</p>
                  <p className="text-4xl font-black italic text-red-400">128</p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'products' && (
            <div className="space-y-8 animate-in fade-in duration-500">
               <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white">Registry Inventory</h2>
               <div className="grid grid-cols-1 gap-4">
                  {products.map(p => (
                    <div key={p.id} className="glass-dark p-6 rounded-3xl border border-red-900/10 flex items-center justify-between group">
                       <div className="flex items-center gap-6">
                          <img src={p.image} className="w-16 h-16 rounded-xl object-cover grayscale group-hover:grayscale-0 transition-all" alt={p.name} />
                          <div>
                             <h4 className="font-black text-white uppercase text-sm tracking-tight">{p.name}</h4>
                             <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">₹{p.price} • {p.category}</p>
                          </div>
                       </div>
                       <button onClick={() => handleDeleteProduct(p.id)} className="p-3 rounded-xl bg-red-950/20 text-red-500 hover:bg-red-600 hover:text-white transition-all">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                       </button>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'add' && (
            <div className="animate-in slide-in-from-bottom-5 duration-500">
              <h2 className="text-4xl font-black italic uppercase tracking-tighter text-white mb-8">Asset Injection</h2>
              <div className="glass-dark p-8 md:p-12 rounded-[40px] border border-red-900/10 max-w-3xl">
                <form onSubmit={handleAddProduct} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase ml-1">Asset Name</label>
                      <input 
                        required 
                        value={newProduct.name} 
                        onChange={e => setNewProduct({...newProduct, name: e.target.value})} 
                        className="w-full bg-black border border-red-900/20 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all text-white font-bold" 
                        placeholder="e.g. Master UI Kit" 
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-black text-slate-500 uppercase ml-1">Price (₹)</label>
                      <input 
                        required 
                        type="number" 
                        value={newProduct.price} 
                        onChange={e => setNewProduct({...newProduct, price: e.target.value})} 
                        className="w-full bg-black border border-red-900/20 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all text-white font-bold" 
                        placeholder="2499" 
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1">Category</label>
                    <select 
                      value={newProduct.category}
                      onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                      className="w-full bg-black border border-red-900/20 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all text-white font-bold"
                    >
                      {['Code', 'Design', 'Assets', 'Video', 'Audio'].map(c => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase ml-1">Image URL</label>
                    <input 
                      required 
                      value={newProduct.image} 
                      onChange={e => setNewProduct({...newProduct, image: e.target.value})} 
                      className="w-full bg-black border border-red-900/20 p-4 rounded-2xl outline-none focus:ring-2 focus:ring-red-600 transition-all text-white font-bold" 
                      placeholder="https://images.unsplash.com/..." 
                    />
                  </div>
                  <button type="submit" className="w-full neon-btn-red py-6 rounded-2xl font-black uppercase text-sm text-white shadow-xl">
                    Confirm Registry Update
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
