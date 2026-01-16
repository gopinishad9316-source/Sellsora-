
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CartItem } from '../types';

interface CartProps {
  items: CartItem[];
  onRemove: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ items, onRemove }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState<'razorpay' | 'upi' | 'stripe'>('upi');
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const networkFee = 49.00;
  const total = subtotal + networkFee;

  const handleFinalPayment = () => {
    setShowConfirm(false);
    setIsProcessing(true);
    setTimeout(() => {
      alert(`Payment Successful! Digital license key for ${items.length} assets has been sent to your email. Check your dashboard for downloads.`);
      setIsProcessing(false);
    }, 2000);
  };

  if (items.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-6 py-32 text-center">
        <h2 className="text-4xl font-black italic uppercase mb-4 text-white">Cart Empty</h2>
        <Link to="/products" className="neon-btn-red text-white px-10 py-4 rounded-2xl font-black uppercase tracking-widest shadow-xl inline-block">Explore Marketplace</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-16 relative">
      {showConfirm && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-black/90 backdrop-blur-md" onClick={() => setShowConfirm(false)}></div>
          <div className="glass-dark p-12 rounded-[48px] border border-red-900/20 w-full max-w-xl relative z-10 animate-in zoom-in-95 duration-300">
             <h3 className="text-3xl font-black italic uppercase mb-8 text-white">Final Review</h3>
             <div className="space-y-4 mb-10 max-h-60 overflow-y-auto pr-4 custom-scrollbar">
                {items.map(item => (
                  <div key={item.id} className="flex justify-between items-center text-sm font-bold border-b border-red-900/10 pb-3">
                    <span className="text-slate-300">{item.name} x{item.quantity}</span>
                    <span className="text-red-500">₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
             </div>
             <div className="space-y-4 border-t border-red-900/20 pt-6 mb-10">
                <div className="flex justify-between text-xs font-black uppercase tracking-widest text-slate-500">
                  <span>Payment Via</span>
                  <span className="text-red-500">{paymentMethod.toUpperCase()}</span>
                </div>
                <div className="flex justify-between text-2xl font-black italic uppercase text-white">
                  <span>Grand Total</span>
                  <span className="text-red-500">₹{total.toFixed(2)}</span>
                </div>
             </div>
             <div className="grid grid-cols-2 gap-4">
                <button onClick={() => setShowConfirm(false)} className="bg-red-950/20 py-4 rounded-2xl font-black uppercase text-xs text-red-500 border border-red-900/20">Go Back</button>
                <button onClick={handleFinalPayment} className="neon-btn-red py-4 rounded-2xl font-black uppercase text-xs text-white">Pay Securely</button>
             </div>
          </div>
        </div>
      )}

      <h1 className="text-5xl font-black italic tracking-tighter uppercase mb-12 neon-glow-red text-red-500">LOADOUT</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-6">
          {items.map(item => (
            <div key={item.id} className="glass-dark p-6 rounded-[32px] border border-red-900/10 flex gap-8 items-center group">
              <div className="w-24 h-24 bg-red-950/20 rounded-2xl overflow-hidden flex-shrink-0 border border-red-900/20">
                <img src={item.image} className="w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500" alt={item.name} />
              </div>
              <div className="flex-grow">
                <h3 className="text-xl font-black text-white uppercase tracking-tight">{item.name}</h3>
                <button onClick={() => onRemove(item.id)} className="text-red-600 hover:text-red-400 text-[10px] font-black uppercase tracking-widest mt-2">Remove Item</button>
              </div>
              <span className="text-2xl font-black text-white">₹{item.price * item.quantity}</span>
            </div>
          ))}
        </div>

        <div className="lg:col-span-1">
          <div className="glass-dark p-10 rounded-[40px] border border-red-900/10 sticky top-28 shadow-2xl">
            <h3 className="text-xl font-black italic uppercase tracking-widest mb-8 text-white">Checkout Protocol</h3>
            
            <p className="text-[10px] font-black text-slate-500 uppercase mb-4 tracking-widest">Select Gateway</p>
            <div className="grid grid-cols-1 gap-3 mb-10">
              <button onClick={() => setPaymentMethod('upi')} className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${paymentMethod === 'upi' ? 'border-red-600 bg-red-600/10' : 'border-white/5 bg-white/5 opacity-50'}`}>
                <span className="text-[10px] font-black uppercase text-white">UPI (PhonePe / GPay)</span>
                <span className="text-[8px] bg-red-600 px-2 py-0.5 rounded text-white">SECURE</span>
              </button>
              <button onClick={() => setPaymentMethod('razorpay')} className={`p-4 rounded-2xl border-2 transition-all flex items-center justify-between ${paymentMethod === 'razorpay' ? 'border-red-600 bg-red-600/10' : 'border-white/5 bg-white/5 opacity-50'}`}>
                <span className="text-[10px] font-black uppercase text-white">Razorpay India</span>
              </button>
            </div>

            <div className="space-y-6 mb-10">
              <div className="flex justify-between text-slate-500 text-sm font-bold uppercase">
                <span>Subtotal</span>
                <span className="text-white">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500 text-sm font-bold uppercase">
                <span>GST / Fee</span>
                <span className="text-white">₹{networkFee.toFixed(2)}</span>
              </div>
              <div className="flex justify-between font-black text-2xl text-white italic uppercase">
                <span>Total</span>
                <span className="text-red-500">₹{total.toFixed(2)}</span>
              </div>
            </div>

            <button 
              disabled={isProcessing}
              onClick={() => setShowConfirm(true)}
              className="w-full neon-btn-red text-white py-5 rounded-[24px] font-black text-lg uppercase shadow-xl"
            >
              {isProcessing ? 'Verifying Gateway...' : 'Initialize Payment'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
