
import React from 'react';
import { X, Trash2, Plus, Minus, Lock, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';

export const CartDrawer: React.FC = () => {
  const { isCartOpen, toggleCart, cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  if (!isCartOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex justify-end">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={toggleCart}></div>
      <div className="relative w-full max-w-[450px] bg-white h-full shadow-2xl flex flex-col animate-slide-in">
        <div className="p-6 border-b flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} className="text-[#ef811a]" />
            <h2 className="text-xl font-bold">Your Cart</h2>
          </div>
          <button onClick={toggleCart} className="p-2 hover:bg-slate-100 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {cart.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-slate-500 mb-6">Your cart is currently empty.</p>
              <button 
                onClick={toggleCart}
                className="bg-[#ef811a] text-white px-8 py-3 rounded-full font-bold hover:brightness-110 transition-all"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            cart.map((item, idx) => (
              <div key={`${item.product.id}-${idx}`} className="flex gap-4">
                <div className="w-24 h-24 bg-slate-100 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <h3 className="font-bold text-slate-900 leading-tight">{item.product.name}</h3>
                    <button onClick={() => removeFromCart(item.product.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-[#ef811a] font-bold mb-3">
                    {item.subscription ? 'SUBSCRIBE & SAVE' : 'ONE-TIME PURCHASE'}
                  </p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center border rounded-lg">
                      <button onClick={() => updateQuantity(item.product.id, item.quantity - 1)} className="p-1.5"><Minus size={14} /></button>
                      <span className="px-3 font-bold text-sm">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.product.id, item.quantity + 1)} className="p-1.5"><Plus size={14} /></button>
                    </div>
                    <span className="font-bold text-slate-900">
                      ${((item.subscription ? item.product.subscriptionPrice : item.product.price) * item.quantity).toFixed(2)}
                    </span>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 border-t bg-slate-50">
            <div className="flex justify-between mb-2">
              <span className="text-slate-500 font-medium">Subtotal</span>
              <span className="text-xl font-extrabold">${totalPrice.toFixed(2)}</span>
            </div>
            <p className="text-xs text-slate-400 mb-6">Taxes and shipping calculated at checkout</p>
            <button className="w-full bg-[#ef811a] text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 hover:brightness-110 transition-all mb-4 shadow-lg shadow-[#ef811a]/20">
              <Lock size={18} />
              Checkout Now
            </button>
            <p className="text-center text-[10px] uppercase tracking-widest font-bold text-slate-400">
              100% Secure Checkout &middot; Free Shipping on $50+
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
