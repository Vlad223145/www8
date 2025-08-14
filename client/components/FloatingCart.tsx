import React from 'react';
import { ShoppingCart } from 'lucide-react';
import { useCart } from '@/contexts/CartContext';

export default function FloatingCart() {
  const { cartCount, setIsCartOpen } = useCart();

  return (
    <button
      onClick={() => setIsCartOpen(true)}
      className="fixed top-4 right-4 z-40 bg-koffee-dark-blue text-white rounded-full p-4 shadow-lg hover:bg-koffee-dark-blue/90 transition-all duration-200 hover:scale-110"
    >
      <ShoppingCart className="w-6 h-6" />
      {cartCount > 0 && (
        <span className="absolute -top-2 -right-2 bg-koffee-orange text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center animate-pulse">
          {cartCount}
        </span>
      )}
    </button>
  );
}
