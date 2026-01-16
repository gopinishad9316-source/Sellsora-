
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { User, UserRole } from '../types';

interface Order {
  id: string;
  date: string;
  total: number;
  items: string[];
  status: 'Delivered' | 'Pending';
}

interface ProfileProps {
  user: User;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  const [activeTab, setActiveTab] = useState<'vault' | 'history' | 'referral'>('vault');
  const [showTerms, setShowTerms] = useState(false);

  const mockOrders: Order[] = [
    { id: 'ORD-9921', date: '2024-03-15', total: 4499.00, items: ['Sellora UI Pro'], status: 'Delivered' },
    { id: 'ORD-8842', date: '2024-02-02', total: 1299.00, items: ['Crimson Cinematics'], status: 'Delivered' }
  ];

  const referralCode = `SELL-${user.name.split(' ')[0].toUpperCase()}-${user.id.slice(-4)}`;
  
  const referralStats = {
    clicks: 452,
    syncs: 18,
    unlocked: 8450.50,
    pending: 3200.00,
    tier: 'SILVER',
    nextTierProgress: 60,
    referralRate: '15%'
  };

  const copyRefLink = () => {
    const link = `https://sellora.io/ref/${referralCode}`;
    navigator.clipboard.writeText(link);
    alert("Referral Link Copied to Clipboard!");
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-16 space-y-12">
      {showTerms && (
        <div className="fixed inset-0 z-[300] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-2xl" onClick={() => setShowTerms(false)}></div>
          <div className="glass-dark p-12 rounded-[40px] border border-red-900/20 w-full max-w-2xl relative z-10 animate-in zoom-in-95 duration-300 overflow-y-auto max-h-[85vh] custom-scrollbar">
             <h3 className="text-3xl font-black italic uppercase mb-8 text-white text-center">Protocol Registry</h3>
             <div className="space-y-6 text-slate-400 text-sm font-medium leading-relaxed">
                <p>1. <span className="text-white font-bold uppercase tracking-widest">Instant Delivery:</span> All digital assets are unlocked instantly upon purchase verification.</p>
                <p>2. <span className="text-white font-bold uppercase tracking-widest">Commission Payouts:</span> Affiliate earnings are cleared after a 7-day retention period.</p>
                <p>3. <span className="text-white font-bold uppercase tracking-widest">Partner Tiers:</span> Ranks are automatically updated based on verified referral volume.</p>
             </div>
             <button onClick={() => setShowTerms(false)} className="mt-12 w-full neon-btn-red py-4 rounded-xl font-black uppercase text-xs text-white">I Acknowledge</button>
          </div>
        </div>
      )}

      <div className="glass-dark rounded-[40px] border border-red-900/10 overflow-hidden shadow-2xl relative">
        <div className="h-56 bg-gradient-to-br from-red-950/60 via-black to-red-900/30 relative">
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        </div>
        <div className="px-10 pb-10 flex flex-col md:flex-row gap-10 -mt-24 relative z-10 items-center md:items-end">
          <div className="relative group">
            <div className="absolute -inset-3 bg-red-600 rounded-[34px] blur-2xl opacity-10 group-hover:opacity-30 transition"></div>
            <img 
              src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=ff0033&color=fff`} 
              className="w-48 h-48 rounded-[30px] border-[8px] border-[#020202] shadow-2xl bg-[#0a0a0a] relative object-cover" 
              alt="avatar" 
            />
          </div>
          <div className="flex-grow text-center md:text-left space-y-5">
            <div className="flex flex-col md:flex-row md:items-center gap-4">
              <h1 className="text-5xl font-black italic uppercase tracking-tighter text-white">{user.name}</h1>
              <div className="flex gap-2 mx-auto md:mx-0">
                  <span className="bg-red-600 text-white px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em]">PLATINUM OPERATIVE</span>
                  <span className="bg-white/5 text-slate-400 border border-white/10 px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-[0.2em]">{referralStats.tier} RANK</span>
              </div>
            </div>
            <p className="text-slate-500 font-bold text-sm tracking-widest">{user.email}</p>
            <div className="flex flex-wrap gap-4 pt-4 justify-center md:justify-start">
               {user.role === UserRole.ADMIN && (
                 <Link to="/admin" className="bg-red-600 text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest shadow-[0_0_20px_rgba(255,0,51,0.4)]">Admin Console</Link>
               )}
               <button onClick={onLogout} className="glass-dark border border-white/10 text-red-500 hover:bg-red-600 hover:text-white px-8 py-3 rounded-xl text-[10px] font-black uppercase tracking-widest transition">Disconnect Link</button>
            </div>
          </div>
        </div>

        <div className="flex px-10 border-t border-red-900/10 bg-black/40 overflow-x-auto no-scrollbar">
           {[
             { id: 'vault', label: 'My Vault' },
             { id: 'history', label: 'Order Archive' },
             { id: 'referral', label: 'Referral Hub' }
           ].map(tab => (
             <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-8 py-7 text-[10px] font-black uppercase tracking-[0.2em] transition-all relative whitespace-nowrap ${activeTab === tab.id ? 'text-red-500' : 'text-slate-600 hover:text-slate-300'}`}
             >
               {tab.label}
               {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-red-600 shadow-[0_0_15px_#ff0033]"></div>}
             </button>
           ))}
        </div>
      </div>

      <div className="min-h-[450px]">
        {activeTab === 'vault' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 animate-in fade-in duration-500">
            {[1, 2].map(i => (
              <div key={i} className="glass-dark p-8 rounded-[30px] border border-red-900/10 group hover:border-red-600/40 transition-all shadow-xl">
                <div className="aspect-video bg-black rounded-2xl mb-6 overflow-hidden border border-red-900/10 group-hover:border-red-600/20 transition">
                  <img src={`https://picsum.photos/600/400?random=${i+100}`} className="w-full h-full object-cover opacity-40 group-hover:opacity-90 transition duration-700" alt="vault asset" />
                </div>
                <h3 className="text-xl font-black text-white italic uppercase tracking-tighter mb-4">Master Asset-0{i}</h3>
                <div className="flex justify-between items-center pt-4 border-t border-white/5">
                   <span className="text-[9px] font-black text-slate-600 uppercase tracking-widest">UNLOCKED</span>
                   <button className="text-[10px] font-black text-red-500 uppercase tracking-widest hover:text-white transition">Download</button>
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === 'history' && (
          <div className="glass-dark rounded-[30px] border border-red-900/10 overflow-hidden animate-in fade-in duration-500 overflow-x-auto">
             <table className="w-full text-left min-w-[600px]">
               <thead className="text-[10px] font-black uppercase tracking-widest text-slate-600 border-b border-red-900/10 bg-red-950/5">
                 <tr>
                   <th className="p-8">ID</th>
                   <th className="p-8">DATE</th>
                   <th className="p-8">ASSET</th>
                   <th className="p-8 text-right">PRICE</th>
                 </tr>
               </thead>
               <tbody className="divide-y divide-red-900/10">
                 {mockOrders.map(order => (
                   <tr key={order.id} className="hover:bg-red-950/5 transition">
                     <td className="p-8 font-black text-white">{order.id}</td>
                     <td className="p-8 text-slate-500 font-bold">{order.date}</td>
                     <td className="p-8">
                        <div className="flex gap-2">
                           {order.items.map(it => (
                             <span key={it} className="text-[9px] font-black bg-red-600/10 text-red-500 px-3 py-1 rounded border border-red-600/10 uppercase">{it}</span>
                           ))}
                        </div>
                     </td>
                     <td className="p-8 text-right text-red-500 font-black text-lg">₹{order.total}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        )}

        {activeTab === 'referral' && (
          <div className="space-y-10 animate-in fade-in duration-500">
             <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 glass-dark p-12 rounded-[40px] border border-red-900/20 relative overflow-hidden flex flex-col justify-between shadow-2xl">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-red-600/5 blur-[120px] rounded-full"></div>
                    <div>
                        <div className="flex items-center gap-4 mb-8">
                            <span className="bg-red-600 text-white px-4 py-1 rounded text-[9px] font-black uppercase tracking-widest">PARTNER CAMPAIGN</span>
                            <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">Rate: {referralStats.referralRate}</span>
                        </div>
                        <h3 className="text-4xl font-black italic uppercase tracking-tighter text-white mb-6">Affiliate Link</h3>
                        <div className="flex flex-col md:flex-row gap-4 mb-8">
                            <div className="flex-grow bg-black border border-red-900/30 p-5 rounded-xl font-mono text-red-500 text-sm overflow-hidden truncate">
                                https://sellora.io/ref/{referralCode}
                            </div>
                            <button onClick={copyRefLink} className="neon-btn-red px-10 py-5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white whitespace-nowrap">Copy Hub Link</button>
                        </div>
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-10 border-t border-red-900/10">
                        <div className="space-y-2">
                            <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Clicks</p>
                            <p className="text-2xl font-black text-white">{referralStats.clicks}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Conversions</p>
                            <p className="text-2xl font-black text-white">{referralStats.syncs}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Unlocked (₹)</p>
                            <p className="text-2xl font-black text-emerald-500">{referralStats.unlocked.toLocaleString()}</p>
                        </div>
                        <div className="space-y-2">
                            <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">Pending (₹)</p>
                            <p className="text-2xl font-black text-red-500">{referralStats.pending.toLocaleString()}</p>
                        </div>
                    </div>
                </div>

                <div className="glass-dark p-10 rounded-[40px] border border-red-900/10 flex flex-col justify-between">
                    <div>
                        <h4 className="text-xl font-black italic uppercase text-white mb-2">Partner Rank</h4>
                        <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-8">Leveling to Gold</p>
                        <div className="space-y-4">
                            <div className="flex justify-between text-[10px] font-black uppercase tracking-widest text-slate-400">
                                <span>{referralStats.tier}</span>
                                <span>GOLD</span>
                            </div>
                            <div className="h-2 w-full bg-black rounded-full overflow-hidden border border-red-900/20">
                                <div className="h-full tier-progress" style={{ width: `${referralStats.nextTierProgress}%` }}></div>
                            </div>
                        </div>
                    </div>
                    <div className="bg-red-600/5 p-6 rounded-2xl border border-red-600/10 mt-8">
                        <p className="text-[10px] font-black text-white uppercase tracking-widest mb-3">GOLD REWARDS</p>
                        <ul className="space-y-2 text-[9px] font-bold text-slate-500 uppercase">
                            <li>• 20% Base Commission</li>
                            <li>• Instant Payout Clearance</li>
                        </ul>
                    </div>
                </div>
             </div>

             <div className="glass-dark rounded-[30px] border border-red-900/10 overflow-hidden">
                <div className="p-8 border-b border-red-900/10 flex justify-between items-center">
                    <h3 className="text-xl font-black italic uppercase text-white">Reward Log</h3>
                    <button className="neon-btn-red px-8 py-3 rounded-lg text-[9px] font-black uppercase text-white shadow-lg">Request Withdrawal</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[400px]">
                        <thead className="text-[10px] font-black uppercase tracking-widest text-slate-600 bg-red-950/5">
                            <tr>
                                <th className="p-6">LOG</th>
                                <th className="p-6">STATUS</th>
                                <th className="p-6 text-right">EARNED</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-red-900/10">
                            {[1, 2, 3].map(i => (
                                <tr key={i} className="hover:bg-red-950/5 transition">
                                    <td className="p-6 font-bold text-slate-300 text-xs italic">Asset Hub Conversion Ref-0{i}</td>
                                    <td className="p-6">
                                        <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase border ${i % 2 === 0 ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20' : 'bg-red-500/10 text-red-500 border-red-500/20'}`}>
                                            {i % 2 === 0 ? 'CLEARED' : 'PENDING'}
                                        </span>
                                    </td>
                                    <td className="p-6 text-right text-white font-black text-xs">₹{(i * 1150).toLocaleString()}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
             </div>
          </div>
        )}
      </div>

      <div className="pt-20 border-t border-red-900/10 flex flex-col md:flex-row justify-between items-center gap-8">
         <p className="text-[10px] font-black text-slate-700 uppercase tracking-[0.4em]">© 2024 SELLORA GLOBAL • ELITE DIGITAL MARKETPLACE</p>
         <div className="flex gap-10">
            <button onClick={() => setShowTerms(true)} className="text-[10px] font-black text-slate-600 uppercase hover:text-red-500 transition tracking-widest">Protocol Rules</button>
            <button className="text-[10px] font-black text-slate-600 uppercase hover:text-red-500 transition tracking-widest">Privacy Policy</button>
         </div>
      </div>
    </div>
  );
};

export default Profile;
