"use client";

import { useCartStore } from '@/store/useCartStore';
import { Minus, Plus, Trash2, ArrowRight, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

export default function CartPage() {
  const { items, updateQuantity, removeItem, getCartTotal } = useCartStore();
  
  if (items.length === 0) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mb-6">
          <ShoppingCart className="w-12 h-12 text-muted-foreground" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Giỏ hàng của bạn đang trống</h1>
        <p className="text-muted-foreground mb-8">Có vẻ như bạn chưa thêm sản phẩm nào vào giỏ hàng.</p>
        <Link href="/" className="px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-primary-hover transition-colors">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-8">Giỏ hàng</h1>
      
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="flex-1 space-y-6">
          {items.map((item) => (
            <div key={item.id} className="flex gap-6 p-6 glass-card items-center">
              <div className="w-24 h-24 rounded-xl bg-muted overflow-hidden flex-shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold text-lg mb-1 truncate">{item.title}</h3>
                <div className="text-primary font-bold">{item.price.toLocaleString('vi-VN')} ₫</div>
              </div>
              
              <div className="flex items-center gap-6">
                <div className="flex items-center border rounded-lg h-10">
                  <button 
                    onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                    className="w-10 h-full flex items-center justify-center hover:bg-muted transition-colors"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <div className="w-10 h-full flex items-center justify-center font-medium text-sm border-x">
                    {item.quantity}
                  </div>
                  <button 
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="w-10 h-full flex items-center justify-center hover:bg-muted transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                
                <div className="text-right w-32 font-bold">
                  {(item.price * item.quantity).toLocaleString('vi-VN')} ₫
                </div>
                
                <button 
                  onClick={() => removeItem(item.id)}
                  className="p-2 text-muted-foreground hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-96">
          <div className="glass-card p-6 sticky top-24">
            <h2 className="text-xl font-bold mb-6">Tổng cộng đơn hàng</h2>
            
            <div className="space-y-4 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tạm tính</span>
                <span className="font-medium">{getCartTotal().toLocaleString('vi-VN')} ₫</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Phí vận chuyển</span>
                <span className="text-green-500 font-medium">Miễn phí</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Thuế (8%)</span>
                <span className="font-medium">{(getCartTotal() * 0.08).toLocaleString('vi-VN')} ₫</span>
              </div>
              <div className="border-t pt-4 flex justify-between text-lg">
                <span className="font-bold">Tổng tiền</span>
                <span className="font-bold text-primary">
                  {(getCartTotal() * 1.08).toLocaleString('vi-VN')} ₫
                </span>
              </div>
            </div>
            
            <Link 
              href="/checkout"
              className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary-hover transition-colors"
            >
              Tiến hành thanh toán <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
