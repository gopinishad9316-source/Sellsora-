
import React from 'react';
import { Link, useLocation } from 'react-router-dom';

interface BottomNavProps {
  cartCount: number;
}

const BottomNav: React.FC<BottomNavProps> = ({ cartCount }) => {
  const location = useLocation();
  const isActive = (path: string) => location.pathname === path;

  const NavLink = ({ to, icon, label, count }: any) => (
    <Link to={to} className={`flex flex-col items-center justify-center w-full h-full relative transition-all duration-300 ${isActive(to) ? 'text-red-500 scale-110' : 'text-slate-600'}`}>
      <div className="relative">
        {icon}
        {count > 0 && <span className="absolute -top-1 -right-2 bg-red-600 text-white text-[9px] font-black px-1.5 py-0.5 rounded-full shadow-[0_0_10px_#ff0033]">{count}</span>}
      </div>
      <span className="text-[9px] mt-1 font-black uppercase tracking-widest">{label}</span>
      {isActive(to) && <div className="absolute -bottom-1 w-1 h-1 bg-red-500 rounded-full shadow-[0_0_10px_#ff0033]"></div>}
    </Link>
  );

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 glass-dark border-t border-red-900/10 flex h-16 items-center justify-around z-50 px-2 shadow-[0_-5px_30px_rgba(0,0,0,0.8)]">
      <NavLink to="/" label="Hub" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>} />
      <NavLink to="/products" label="Market" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 6h16M4 12h16M4 18h16" /></svg>} />
      <NavLink to="/cart" label="Cart" count={cartCount} icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>} />
      <NavLink to="/profile" label="ID" icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>} />
    </div>
  );
};

export default BottomNav;
