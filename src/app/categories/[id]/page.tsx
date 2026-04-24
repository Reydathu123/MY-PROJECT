import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { Star, ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";

export default async function CategoryDetailPage({ params }: { params: { id: string } }) {
  const category = await prisma.category.findUnique({
    where: { id: params.id },
    include: {
      products: {
        include: {
          seller: {
            select: { name: true }
          }
        }
      }
    }
  });

  if (!category) {
    notFound();
  }

  return (
    <div className="container mx-auto px-4 py-12">
      <Link href="/categories" className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Quay lại danh mục
      </Link>

      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-2">{category.name}</h1>
        <p className="text-muted-foreground">{category.products.length} sản phẩm được tìm thấy</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {category.products.map((product) => (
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
              <p className="text-xs text-muted-foreground mb-3">Người bán: {product.seller?.name || "MarketSpace"}</p>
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

      {category.products.length === 0 && (
        <div className="text-center py-24 bg-muted/30 rounded-3xl">
          <p className="text-muted-foreground">Hiện chưa có sản phẩm nào trong danh mục này.</p>
        </div>
      )}
    </div>
  );
}
