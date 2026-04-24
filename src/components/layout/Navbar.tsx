"use client";

import Link from 'next/link';
import { User, Search, Store, LogOut } from 'lucide-react';
import CartIcon from '@/components/cart/CartIcon';
import { useSession, signOut } from 'next-auth/react';

export default function Navbar() {
  const { data: session } = useSession();

  return (
    <header className="sticky top-0 z-50 w-full glass border-b">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary text-white p-2 rounded-xl group-hover:scale-105 transition-transform">
              <Store className="w-5 h-5" />
            </div>
            <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              MarketSpace
            </span>
          </Link>
          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-muted-foreground">
            <Link href="/categories" className="hover:text-foreground transition-colors">Danh mục</Link>
            <Link href="/deals" className="hover:text-foreground transition-colors">Khuyến mãi</Link>
            <Link href="/seller/dashboard" className="hover:text-foreground transition-colors">Bán hàng</Link>
            {(session?.user as any)?.role === "ADMIN" && (
              <Link href="/admin/dashboard" className="hover:text-foreground transition-colors text-amber-500">Quản trị</Link>
            )}
          </nav>
        </div>

        <div className="flex-1 max-w-md px-6 hidden md:block">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input 
              type="search" 
              placeholder="Tìm kiếm sản phẩm..." 
              className="w-full h-10 pl-10 pr-4 rounded-full bg-muted border-none focus:ring-2 focus:ring-primary/20 transition-shadow outline-none text-sm"
            />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <CartIcon />
          
          {session?.user ? (
            <div className="flex items-center gap-4">
              <div className="hidden md:flex flex-col items-end">
                <span className="text-sm font-bold">{session.user.name}</span>
                <span className="text-xs text-muted-foreground">{session.user.email}</span>
              </div>
              <button 
                onClick={() => signOut()}
                className="flex items-center gap-2 p-2 hover:bg-red-500/10 hover:text-red-500 rounded-full transition-colors md:px-4 md:py-2 md:rounded-xl"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden md:inline text-sm font-medium">Đăng xuất</span>
              </button>
            </div>
          ) : (
            <Link href="/login" className="flex items-center gap-2 p-2 hover:bg-muted rounded-full transition-colors md:px-4 md:py-2 md:rounded-xl">
              <User className="w-5 h-5 text-foreground" />
              <span className="hidden md:inline text-sm font-medium">Đăng nhập</span>
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
