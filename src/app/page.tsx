import Link from "next/link";
import { ArrowRight, Star, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { seedDatabase } from "@/lib/seed";

export default async function Home() {
  // Tự động seed dữ liệu nếu DB trống
  await seedDatabase();

  const categories = await prisma.category.findMany({
    include: {
      _count: {
        select: { products: true }
      }
    }
  });

  const products = await prisma.product.findMany({
    take: 8,
    orderBy: { createdAt: 'desc' }
  });

  return (
    <div className="flex-1 w-full">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-zinc-950 text-white pt-24 pb-32">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-zinc-950 to-secondary/20 opacity-50"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/30 rounded-full blur-[120px] pointer-events-none"></div>
        
        <div className="container relative mx-auto px-4 text-center z-10">
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/60">
            Tương Lai Của <br className="hidden md:block"/> Thương Mại Điện Tử
          </h1>
          <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
            Khám phá các sản phẩm cao cấp từ những người bán hàng uy tín trên toàn thế giới. Giao hàng nhanh, thanh toán an toàn và trải nghiệm mua sắm mượt mà.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/products" className="px-8 py-4 bg-primary hover:bg-primary-hover text-white rounded-full font-semibold transition-all hover:scale-105 flex items-center gap-2">
              Bắt đầu mua sắm <ArrowRight className="w-5 h-5" />
            </Link>
            <Link href="/seller/register" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white rounded-full font-semibold transition-all backdrop-blur-sm border border-white/10">
              Trở thành người bán
            </Link>
          </div>
          
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto text-left">
            <div className="glass p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-primary/20 p-3 rounded-xl"><Zap className="w-6 h-6 text-primary" /></div>
              <div>
                <h3 className="font-semibold text-white mb-1">Cực kỳ nhanh chóng</h3>
                <p className="text-sm text-zinc-400">Giao hàng trong ngày cho hàng ngàn mặt hàng.</p>
              </div>
            </div>
            <div className="glass p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-secondary/20 p-3 rounded-xl"><ShieldCheck className="w-6 h-6 text-secondary" /></div>
              <div>
                <h3 className="font-semibold text-white mb-1">Thanh toán an toàn</h3>
                <p className="text-sm text-zinc-400">Giao dịch được bảo vệ 100%.</p>
              </div>
            </div>
            <div className="glass p-6 rounded-2xl flex items-start gap-4">
              <div className="bg-accent/20 p-3 rounded-xl"><TrendingUp className="w-6 h-6 text-accent" /></div>
              <div>
                <h3 className="font-semibold text-white mb-1">Đang thịnh hành</h3>
                <p className="text-sm text-zinc-400">Khám phá những gì đang hot nhất hiện nay.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-24 container mx-auto px-4">
        <div className="flex items-end justify-between mb-10">
          <div>
            <h2 className="text-3xl font-bold mb-2">Mua sắm theo danh mục</h2>
            <p className="text-muted-foreground">Tìm chính xác những gì bạn đang tìm kiếm</p>
          </div>
          <Link href="/categories" className="text-primary font-medium hover:underline flex items-center gap-1">
            Xem tất cả <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link key={category.id} href={`/categories/${category.id}`} className="group relative h-64 rounded-2xl overflow-hidden shadow-sm border border-border">
              {category.imageUrl && <img src={category.imageUrl} alt={category.name} className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-xl font-bold mb-1">{category.name}</h3>
                <p className="text-sm text-white/80">{category._count.products} Sản phẩm</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Trending Products */}
      <section className="py-24 bg-muted/50">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold mb-2">Sản phẩm thịnh hành</h2>
              <p className="text-muted-foreground">Sản phẩm được ưa chuộng nhất tuần này</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${product.id}`} className="glass-card overflow-hidden group">
                <div className="relative h-64 bg-zinc-100 dark:bg-zinc-800">
                  <img src={product.imageUrl} alt={product.title} className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-5">
                  <div className="flex items-center gap-1 text-amber-500 mb-2 text-sm">
                    <Star className="w-4 h-4 fill-current" />
                    <span className="font-medium text-foreground">4.5</span>
                    <span className="text-muted-foreground">(24)</span>
                  </div>
                  <h3 className="font-semibold mb-2 line-clamp-1 group-hover:text-primary transition-colors">{product.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold">{product.price.toLocaleString('vi-VN')} ₫</span>
                    <button className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                      +
                    </button>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
