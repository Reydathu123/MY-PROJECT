"use client";

import { useState } from 'react';
import { Star, Truck, Shield, Minus, Plus, ShoppingCart, Check } from 'lucide-react';
import { useCartStore } from '@/store/useCartStore';
import Link from 'next/link';

interface ProductDetailsClientProps {
// eslint-disable-next-line @typescript-eslint/no-explicit-any
  product: any;
}

export default function ProductDetailsClient({ product }: ProductDetailsClientProps) {
  const [quantity, setQuantity] = useState(1);
  const [isAdded, setIsAdded] = useState(false);
  const addItem = useCartStore((state) => state.addItem);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      title: product.title,
      price: product.price,
      image: product.imageUrl,
      quantity,
    });
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="flex flex-col md:flex-row gap-12">
      {/* Product Image */}
      <div className="w-full md:w-1/2">
        <div className="rounded-3xl overflow-hidden bg-muted aspect-square relative border">
          <img 
            src={product.imageUrl} 
            alt={product.title} 
            className="absolute inset-0 w-full h-full object-cover"
          />
        </div>
      </div>

      {/* Product Info */}
      <div className="w-full md:w-1/2 flex flex-col">
        <div className="mb-2 flex items-center gap-2">
          <span className="text-sm font-medium text-primary bg-primary/10 px-3 py-1 rounded-full">
            Bán chạy nhất
          </span>
          {product.category && (
            <span className="text-sm text-muted-foreground">trong {product.category.name}</span>
          )}
        </div>
        
        <h1 className="text-4xl font-bold mb-4">{product.title}</h1>
        
        <div className="flex items-center gap-4 mb-6">
          <div className="flex items-center gap-1 text-amber-500">
            <Star className="w-5 h-5 fill-current" />
            <span className="font-bold text-foreground">{product.rating}</span>
            <span className="text-muted-foreground font-normal">({product.reviews} đánh giá)</span>
          </div>
          <div className="w-1 h-1 rounded-full bg-border"></div>
          <span className="text-sm text-muted-foreground">
            Bán bởi <Link href="#" className="font-medium text-foreground hover:underline">{product.seller.name}</Link>
          </span>
        </div>

        <div className="text-4xl font-bold mb-6">{product.price.toLocaleString('vi-VN')} ₫</div>
        
        <p className="text-lg text-muted-foreground mb-8">
          {product.description}
        </p>

        {product.features && product.features.length > 0 && (
          <div className="space-y-4 mb-8">
            <h3 className="font-semibold text-lg">Đặc điểm nổi bật</h3>
            <ul className="space-y-2">
              {product.features.map((feature: string, i: number) => (
                <li key={i} className="flex items-center gap-2 text-muted-foreground">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-auto space-y-6">
          <div className="flex items-center gap-4">
            <div className="flex items-center border rounded-xl overflow-hidden h-14">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-14 h-full flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <div className="w-12 h-full flex items-center justify-center font-medium border-x">
                {quantity}
              </div>
              <button 
                onClick={() => setQuantity(quantity + 1)}
                className="w-14 h-full flex items-center justify-center hover:bg-muted transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button 
              onClick={handleAddToCart}
              className={`flex-1 h-14 rounded-xl font-bold text-lg flex items-center justify-center gap-2 transition-all ${
                isAdded ? 'bg-green-500 text-white' : 'bg-primary hover:bg-primary-hover text-white'
              }`}
            >
              {isAdded ? (
                <><Check className="w-5 h-5" /> Đã thêm vào giỏ</>
              ) : (
                <><ShoppingCart className="w-5 h-5" /> Thêm vào giỏ hàng</>
              )}
            </button>
          </div>
          
          <div className="grid grid-cols-2 gap-4 pt-6 border-t">
            <div className="flex items-center gap-3">
              <div className="bg-muted p-2 rounded-lg"><Truck className="w-5 h-5 text-foreground" /></div>
              <div>
                <div className="font-semibold text-sm">Giao hàng miễn phí</div>
                <div className="text-xs text-muted-foreground">1-2 ngày làm việc</div>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-muted p-2 rounded-lg"><Shield className="w-5 h-5 text-foreground" /></div>
              <div>
                <div className="font-semibold text-sm">Bảo hành 1 năm</div>
                <div className="text-xs text-muted-foreground">Chính sách bảo hành toàn diện</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
