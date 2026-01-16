
import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import Navbar from './components/Navbar';
import BottomNav from './components/BottomNav';
import Home from './pages/Home';
import Products from './pages/Products';
import ProductDetail from './pages/ProductDetail';
import Cart from './pages/Cart';
import Profile from './pages/Profile';
import Auth from './pages/Auth';
import AdminDashboard from './pages/AdminDashboard';
import { User, UserRole, CartItem, Product } from './types';

const INITIAL_PRODUCTS: Product[] = [
  { 
    id: '1', 
    name: 'Neo-Genesis UI Kit', 
    price: 4999, 
    category: 'Code', 
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200', 
    description: 'Ultra-modern React components with cyber-aesthetic animations and deep dark mode optimization.', 
    rating: 4.9, 
    salesCount: 1420 
  },
  { 
    id: '2', 
    name: 'Midnight LUTs Pack', 
    price: 1899, 
    category: 'Video', 
    image: 'https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&q=80&w=1200', 
    description: 'Cinematic color presets designed for low-light urban videography and professional storytelling.', 
    rating: 4.7, 
    salesCount: 2840 
  },
  { 
    id: '3', 
    name: 'Neuro-Voice AI', 
    price: 3499, 
    category: 'Assets', 
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1200', 
    description: 'High-fidelity AI voice training models with natural Hindi and English inflections.', 
    rating: 5.0, 
    salesCount: 950 
  },
  { 
    id: '4', 
    name: 'Abstract Motion Backgrounds', 
    price: 999, 
    category: 'Design', 
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&q=80&w=1200', 
    description: '4K seamless looping backgrounds for streaming overlays and high-end video presentations.', 
    rating: 4.8, 
    salesCount: 1120 
  },
  { 
    id: '5', 
    name: 'Python Algo-Trader V3', 
    price: 12500, 
    category: 'Code', 
    image: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=1200', 
    description: 'Advanced backtesting and automated execution scripts for NSE/BSE markets.', 
    rating: 4.6, 
    salesCount: 310 
  }
];

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('ds_user');
    return saved ? JSON.parse(saved) : null;
  });
  
  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('ds_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [products, setProducts] = useState<Product[]>(() => {
    const saved = localStorage.getItem('ds_products');
    if (!saved) {
      localStorage.setItem('ds_products', JSON.stringify(INITIAL_PRODUCTS));
      return INITIAL_PRODUCTS;
    }
    return JSON.parse(saved);
  });

  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  useEffect(() => {
    const syncData = () => {
      const savedProducts = localStorage.getItem('ds_products');
      if (savedProducts) setProducts(JSON.parse(savedProducts));
      
      const savedUser = localStorage.getItem('ds_user');
      if (savedUser) setUser(JSON.parse(savedUser));
    };

    window.addEventListener('storage', syncData);
    window.addEventListener('registryUpdate', syncData);
    
    return () => {
      window.removeEventListener('storage', syncData);
      window.removeEventListener('registryUpdate', syncData);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('ds_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('ds_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const exists = prev.find(item => item.id === product.id);
      if (exists) return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ds_user');
  };

  return (
    <Router>
      <div className="min-h-screen flex flex-col pb-20 md:pb-0 bg-[#020202] font-sans">
        {!isMobile && <Navbar user={user} cartCount={cart.length} onLogout={logout} />}
        {isMobile && (
           <header className="sticky top-0 z-50 glass-dark border-b border-red-900/20 px-6 py-4 flex justify-between items-center">
              <span className="text-xl font-black italic tracking-tighter neon-glow-red font-heading uppercase text-red-500">SELL<span className="text-white">ORA</span></span>
              <div className="flex gap-4">
                <Link to="/cart" className="relative p-1 text-red-400">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 11V7a4 4 0 11-8 0v4M5 9h14l1 12H4L5 9z" /></svg>
                  {cart.length > 0 && <span className="absolute top-0 right-0 w-2 h-2 bg-red-600 rounded-full"></span>}
                </Link>
              </div>
           </header>
        )}
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home products={products} addToCart={addToCart} />} />
            <Route path="/products" element={<Products products={products} addToCart={addToCart} />} />
            <Route path="/product/:id" element={<ProductDetail addToCart={addToCart} />} />
            <Route path="/cart" element={<Cart items={cart} onRemove={removeFromCart} />} />
            <Route path="/profile" element={user ? <Profile user={user} onLogout={logout} /> : <Navigate to="/auth" />} />
            <Route path="/auth" element={<Auth onLogin={(u) => setUser(u)} />} />
            <Route path="/admin" element={user?.role === UserRole.ADMIN ? <AdminDashboard /> : <Navigate to="/" />} />
          </Routes>
        </main>
        {isMobile && <BottomNav cartCount={cart.length} />}
      </div>
    </Router>
  );
};

export default App;
