import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Star, Zap, Percent } from "lucide-react";

export default async function DealsPage() {
  const products = await prisma.product.findMany({
    take: 12,
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="bg-gradient-to-r from-red-600 to-orange-500 rounded-3xl p-12 mb-12 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 p-8 opacity-20">
          <Zap className="w-64 h-64" />
        </div>
        <div className="relative z-10">
          <h1 className="text-5xl font-extrabold mb-4 flex items-center gap-4">
            <Percent className="w-12 h-12" /> Siêu Khuyến Mãi
          </h1>
          <p className="text-xl opacity-90 max-w-xl">
            Đừng bỏ lỡ những ưu đãi hấp dẫn nhất trong tuần. Giảm giá lên đến 50% cho các mặt hàng được chọn lọc.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {products.map((product) => (
          <Link key={product.id} href={`/products/${product.id}`} className="glass-card overflow-hidden group relative">
            <div className="absolute top-4 left-4 z-10 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
              Giảm 20%
            </div>
            <div className="relative h-64 bg-zinc-100 dark:bg-zinc-800">
              <img src={product.imageUrl} alt={product.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-5">
              <div className="flex items-center gap-1 text-amber-500 mb-2 text-sm">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-medium text-foreground">4.8</span>
              </div>
              <h3 className="font-semibold mb-2 line-clamp-1 group-hover:text-primary transition-colors">{product.title}</h3>
              <div className="flex flex-col gap-1">
                <span className="text-sm text-muted-foreground line-through">
                  {(product.price * 1.25).toLocaleString('vi-VN')} ₫
                </span>
                <div className="flex items-center justify-between">
                  <span className="text-xl font-bold text-red-500">{product.price.toLocaleString('vi-VN')} ₫</span>
                  <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                    +
                  </button>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
