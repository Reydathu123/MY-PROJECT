import Link from 'next/link';
import { Package, DollarSign, ShoppingBag, TrendingUp, Plus } from 'lucide-react';
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function SellerDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      products: {
        orderBy: { createdAt: 'desc' },
        include: {
          orderItems: true
        }
      },
    }
  });

  if (!user || user.role !== "SELLER") {
    redirect("/seller/register");
  }

  const products = user.products;
  const totalStock = products.reduce((acc, curr) => acc + curr.stock, 0);
  
  // Tính toán doanh thu thực tế từ OrderItems
  let totalRevenue = 0;
  let totalOrders = 0;
  
  products.forEach(product => {
    product.orderItems.forEach(item => {
      totalRevenue += item.price * item.quantity;
      totalOrders += 1;
    });
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Kênh Người Bán</h1>
          <p className="text-muted-foreground">Chào mừng {user.name}, hãy quản lý gian hàng của bạn.</p>
        </div>
        <Link href="/seller/products/new" className="px-6 py-3 bg-primary text-white rounded-xl font-medium hover:bg-primary-hover transition-colors flex items-center gap-2">
          <Plus className="w-5 h-5" /> Thêm sản phẩm
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="glass-card p-6 border-l-4 border-l-primary">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-muted-foreground">Tổng sản phẩm</h3>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Package className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{products.length}</div>
          <p className="text-sm text-muted-foreground">Mặt hàng đang đăng</p>
        </div>
        
        <div className="glass-card p-6 border-l-4 border-l-green-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-muted-foreground">Tổng tồn kho</h3>
            <div className="w-10 h-10 rounded-full bg-green-500/10 flex items-center justify-center text-green-500">
              <TrendingUp className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{totalStock}</div>
          <p className="text-sm text-muted-foreground">Sẵn sàng giao</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-secondary">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-muted-foreground">Đã bán</h3>
            <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{totalOrders}</div>
          <p className="text-sm text-muted-foreground">Sản phẩm đã bán</p>
        </div>

        <div className="glass-card p-6 border-l-4 border-l-accent">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-muted-foreground">Doanh thu</h3>
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold mb-1">{totalRevenue.toLocaleString('vi-VN')} ₫</div>
          <p className="text-sm text-muted-foreground">Tổng thu nhập</p>
        </div>
      </div>

      <h2 className="text-xl font-bold mb-6">Danh sách sản phẩm</h2>
      <div className="glass-card overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b bg-muted/50">
              <th className="p-4 font-semibold">Sản phẩm</th>
              <th className="p-4 font-semibold">Giá</th>
              <th className="p-4 font-semibold">Tồn kho</th>
              <th className="p-4 font-semibold">Đã bán</th>
              <th className="p-4 font-semibold text-right">Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors">
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <img src={p.imageUrl} alt={p.title} className="w-12 h-12 bg-muted rounded-lg object-cover" />
                    <div>
                      <div className="font-medium">{p.title}</div>
                      <div className="text-xs text-muted-foreground truncate max-w-[200px]">{p.description}</div>
                    </div>
                  </div>
                </td>
                <td className="p-4 font-medium">{p.price.toLocaleString('vi-VN')} ₫</td>
                <td className="p-4">{p.stock}</td>
                <td className="p-4">{p.orderItems.length}</td>
                <td className="p-4 text-right">
                  <button className="text-sm font-medium text-primary hover:underline">Chỉnh sửa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
