
import React from 'react';
import { Link } from 'react-router-dom';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  cartCount: number;
  onLogout: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ user, cartCount, onLogout }) => {
  return (
    <nav className="glass-dark sticky top-0 z-[100] border-b border-red-900/20 py-2">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between h-16 items-center">
          <div className="flex items-center gap-10">
            <Link to="/" className="text-2xl font-black flex items-center gap-2 group">
              <div className="w-10 h-10 bg-red-600 rounded-lg flex items-center justify-center shadow-[0_0_20px_rgba(255,0,51,0.5)] group-hover:scale-110 transition-transform">
                <span className="text-white text-xl font-bold italic">S</span>
              </div>
              <span className="tracking-tighter neon-glow-red font-heading uppercase">SELL<span className="text-red-500">ORA</span></span>
            </Link>
            <div className="hidden md:flex space-x-8 text-slate-500 font-bold text-sm">
              <Link to="/" className="hover:text-red-500 transition-colors uppercase tracking-widest text-[10px]">Market</Link>
              <Link to="/products" className="hover:text-red-500 transition-colors uppercase tracking-widest text-[10px]">Vault</Link>
              <Link to="/" className="hover:text-red-500 transition-colors uppercase tracking-widest text-[10px]">Partners</Link>
            </div>
          </div>

          <div className="flex items-center space-x-5">
            <Link to="/cart" className="relative group">
              <div className="p-2.5 rounded-xl bg-red-950/20 text-red-400 group-hover:text-red-500 transition-all border border-red-900/20 group-hover:border-red-600/30">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 11-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
              </div>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center border-2 border-[#020202] shadow-[0_0_10px_rgba(255,0,51,0.5)]">
                  {cartCount}
                </span>
              )}
            </Link>
            
            {user ? (
              <div className="flex items-center gap-4 pl-4 border-l border-white/5">
                <Link to="/profile" className="flex items-center gap-3 group">
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold text-slate-200 leading-tight">{user.name}</p>
                    <p className="text-[9px] text-red-500 font-black uppercase tracking-widest opacity-70">OPERATIVE</p>
                  </div>
                  <img src={user.avatar || `https://ui-avatars.com/api/?name=${user.name}&background=ff0033&color=fff`} className="w-9 h-9 rounded-lg border border-red-900/20 group-hover:border-red-500 transition-all" alt="avatar" />
                </Link>
              </div>
            ) : (
              <Link to="/auth" className="neon-btn-red text-white px-6 py-2.5 rounded-lg font-black text-xs uppercase tracking-widest shadow-lg">
                Link Access
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
