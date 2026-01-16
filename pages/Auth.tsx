
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../types';

interface AuthProps {
  onLogin: (user: any) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const isAdmin = email === 'gopinishad9316@gmail.com' && password === 'GKING';
    
    const mockUser = {
      id: isAdmin ? 'admin-001' : 'u-' + Math.random().toString(36).substr(2, 9),
      name: isAdmin ? 'Master Admin' : (isLogin ? 'User' : name),
      email: email,
      role: isAdmin ? UserRole.ADMIN : UserRole.USER,
      avatar: `https://ui-avatars.com/api/?name=${isAdmin ? 'A' : 'U'}&background=ff0033&color=fff`
    };

    onLogin(mockUser);
    navigate(isAdmin ? '/admin' : '/');
  };

  return (
    <div className="min-h-[90vh] flex items-center justify-center px-4 relative">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/10 blur-[150px] rounded-full"></div>
      
      <div className="max-w-md w-full glass-dark p-10 rounded-[40px] shadow-2xl border border-red-900/10 relative z-10">
        <div className="text-center mb-10">
          <h2 className="text-4xl font-black italic tracking-tighter mb-2 uppercase text-white">
            {isLogin ? 'AUTH PORTAL' : 'JOIN UNIT'}
          </h2>
          <p className="text-slate-500 font-bold text-sm">Initialize your Indian creator profile</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {!isLogin && (
            <input 
              type="text" 
              className="w-full p-4 rounded-2xl bg-black border border-red-900/20 text-white focus:ring-2 focus:ring-red-600 outline-none transition font-bold" 
              placeholder="Identity Name" 
              required
              value={name}
              onChange={e => setName(e.target.value)}
            />
          )}
          <input 
            type="email" 
            className="w-full p-4 rounded-2xl bg-black border border-red-900/20 text-white focus:ring-2 focus:ring-red-600 outline-none transition font-bold" 
            placeholder="Email ID" 
            required
            value={email}
            onChange={e => setEmail(e.target.value)}
          />
          <input 
            type="password" 
            className="w-full p-4 rounded-2xl bg-black border border-red-900/20 text-white focus:ring-2 focus:ring-red-600 outline-none transition font-bold" 
            placeholder="Secure Key" 
            required
            value={password}
            onChange={e => setPassword(e.target.value)}
          />
          
          <button type="submit" className="neon-btn-red w-full text-white p-5 rounded-2xl font-black text-lg shadow-xl uppercase tracking-widest">
            {isLogin ? 'Authorize' : 'Initialize'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setIsLogin(!isLogin)}
            className="text-slate-500 text-xs font-black uppercase tracking-widest hover:text-red-500 transition"
          >
            {isLogin ? "Need Access? Create ID" : "Already Identified? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Auth;
