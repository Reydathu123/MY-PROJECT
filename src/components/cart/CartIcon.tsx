"use client";

import Link from 'next/link';
import { ShoppingCart } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import { useEffect, useState } from 'react';

export default function CartIcon() {
  const [mounted, setMounted] = useState(false);
  const getCartCount = useCartStore((state) => state.getCartCount);
  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  return (
    <Link href="/cart" className="relative p-2 hover:bg-muted rounded-full transition-colors">
      <ShoppingCart className="w-5 h-5 text-foreground" />
      {mounted && getCartCount() > 0 && (
        <span className="absolute -top-1 -right-1 w-5 h-5 bg-accent text-white text-[10px] font-bold flex items-center justify-center rounded-full shadow-sm">
          {getCartCount()}
        </span>
      )}
    </Link>
  );
}
