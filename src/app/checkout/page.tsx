"use client";

import { useState, useEffect } from 'react';
import { CheckCircle2, Loader2, ArrowLeft } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createOrder } from '@/lib/actions/order';

export default function CheckoutPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState("");
  const { getCartTotal, clearCart, items } = useCartStore();
  const router = useRouter();

  useEffect(() => {
    if (items.length === 0 && !isSuccess) {
      router.push('/cart');
    }
  }, [items.length, isSuccess, router]);

  if (items.length === 0 && !isSuccess) {
    return null;
  }

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    setError("");
    
    try {
      const orderData = {
        items: items.map(item => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: getCartTotal() * 1.08 // Bao gồm thuế
      };

      await createOrder(orderData);
      
      setIsProcessing(false);
      setIsSuccess(true);
      clearCart();
    } catch (err: any) {
      console.error("Checkout error:", err);
      setError(err.message || "Đã xảy ra lỗi trong quá trình thanh toán");
      setIsProcessing(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="container mx-auto px-4 py-24 flex flex-col items-center justify-center text-center">
        <div className="w-24 h-24 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-12 h-12" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Đơn hàng đã được xác nhận!</h1>
        <p className="text-muted-foreground mb-8 max-w-md">
          Cảm ơn bạn đã mua sắm. Chúng tôi đã nhận được đơn hàng của bạn và sẽ gửi email xác nhận cùng thông tin theo dõi đơn hàng sớm nhất.
        </p>
        <Link href="/" className="px-8 py-4 bg-primary text-white rounded-full font-semibold hover:bg-primary-hover transition-colors">
          Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-12 max-w-4xl">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/cart" className="p-2 hover:bg-muted rounded-full transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-3xl font-bold">Thanh toán</h1>
      </div>

      <div className="flex flex-col md:flex-row gap-12">
        {/* Form */}
        <div className="flex-1">
          <form id="checkout-form" onSubmit={handleCheckout} className="space-y-8">
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 text-red-500 rounded-xl text-sm">
                {error}
              </div>
            )}
            
            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-4">Thông tin giao hàng</h2>
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium mb-1">Họ</label>
                  <input required type="text" className="w-full h-10 px-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="Nguyễn" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium mb-1">Tên</label>
                  <input required type="text" className="w-full h-10 px-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="Văn A" />
                </div>
                <div className="col-span-2">
                  <label className="block text-sm font-medium mb-1">Địa chỉ</label>
                  <input required type="text" className="w-full h-10 px-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="123 Đường Lê Lợi" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium mb-1">Thành phố</label>
                  <input required type="text" className="w-full h-10 px-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="Hồ Chí Minh" />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-sm font-medium mb-1">Mã bưu điện</label>
                  <input required type="text" className="w-full h-10 px-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none" defaultValue="700000" />
                </div>
              </div>
            </div>

            <div className="glass-card p-6">
              <h2 className="text-xl font-bold mb-4">Phương thức thanh toán</h2>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 border rounded-xl border-primary bg-primary/5">
                  <input type="radio" name="payment" id="card" className="w-4 h-4 text-primary" defaultChecked />
                  <label htmlFor="card" className="font-medium flex-1">Thẻ tín dụng (Thử nghiệm)</label>
                  <div className="flex gap-1">
                    <div className="w-8 h-5 bg-blue-500 rounded text-[8px] text-white flex items-center justify-center font-bold">VISA</div>
                    <div className="w-8 h-5 bg-red-500 rounded text-[8px] text-white flex items-center justify-center font-bold">MC</div>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="col-span-2">
                    <label className="block text-sm font-medium mb-1">Số thẻ</label>
                    <input required type="text" className="w-full h-10 px-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none font-mono" placeholder="4242 4242 4242 4242" defaultValue="4242 4242 4242 4242" />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-medium mb-1">Ngày hết hạn</label>
                    <input required type="text" className="w-full h-10 px-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none font-mono" placeholder="MM/YY" defaultValue="12/26" />
                  </div>
                  <div className="col-span-1">
                    <label className="block text-sm font-medium mb-1">CVC</label>
                    <input required type="text" className="w-full h-10 px-3 rounded-lg border bg-background focus:ring-2 focus:ring-primary/20 outline-none font-mono" placeholder="123" defaultValue="123" />
                  </div>
                </div>
              </div>
            </div>
          </form>
        </div>

        {/* Order Summary */}
        <div className="w-full md:w-80">
          <div className="glass-card p-6 sticky top-24">
            <h2 className="font-bold mb-4">Tóm tắt đơn hàng</h2>
            <div className="space-y-3 mb-6">
              {items.map((item) => (
                <div key={item.id} className="flex gap-3 items-center">
                  <div className="w-12 h-12 rounded bg-muted overflow-hidden flex-shrink-0">
                    <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-medium truncate">{item.title}</div>
                    <div className="text-xs text-muted-foreground">SL: {item.quantity}</div>
                  </div>
                  <div className="text-sm font-bold">{(item.price * item.quantity).toLocaleString('vi-VN')} ₫</div>
                </div>
              ))}
            </div>
            
            <div className="border-t pt-4 space-y-2 text-sm mb-6">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Tạm tính</span>
                <span>{getCartTotal().toLocaleString('vi-VN')} ₫</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Thuế (8%)</span>
                <span>{(getCartTotal() * 0.08).toLocaleString('vi-VN')} ₫</span>
              </div>
              <div className="flex justify-between font-bold text-lg pt-2 border-t mt-2">
                <span>Tổng tiền</span>
                <span className="text-primary">{(getCartTotal() * 1.08).toLocaleString('vi-VN')} ₫</span>
              </div>
            </div>

            <button 
              form="checkout-form"
              type="submit"
              disabled={isProcessing}
              className="w-full py-4 bg-primary text-white rounded-xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary-hover transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isProcessing ? (
                <><Loader2 className="w-5 h-5 animate-spin" /> Đang xử lý...</>
              ) : (
                `Thanh toán ${(getCartTotal() * 1.08).toLocaleString('vi-VN')} ₫`
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
