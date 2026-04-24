import { Users, ShoppingBag, Store, AlertCircle, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function AdminDashboard() {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    redirect("/login");
  }

  // Thực tế cần kiểm tra ROLE = ADMIN
  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  });

  // Tạm thời cho phép truy cập nếu là admin, nếu không chuyển hướng (ở đây demo ta check role)
  if (!user || user.role !== "ADMIN") {
    // redirect("/"); // Uncomment in production
  }

  const [userCount, orderCount, productCount, recentUsers, recentOrders] = await Promise.all([
    prisma.user.count(),
    prisma.order.count(),
    prisma.product.count(),
    prisma.user.findMany({ take: 5, orderBy: { createdAt: 'desc' } }),
    prisma.order.findMany({ take: 5, orderBy: { createdAt: 'desc' }, include: { user: true } })
  ]);

  const totalRevenue = await prisma.order.aggregate({
    _sum: { totalAmount: true }
  });

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Bảng Quản Trị</h1>
          <p className="text-muted-foreground">Tổng quan hệ thống và quản lý người dùng</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="glass-card p-6 border-b-4 border-b-primary">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-muted-foreground">Tổng người dùng</h3>
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{userCount.toLocaleString()}</div>
          <p className="text-sm text-green-500 flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> Tăng trưởng ổn định
          </p>
        </div>
        
        <div className="glass-card p-6 border-b-4 border-b-secondary">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-muted-foreground">Tổng sản phẩm</h3>
            <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <Store className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{productCount.toLocaleString()}</div>
          <p className="text-sm text-muted-foreground">Đang được đăng bán</p>
        </div>

        <div className="glass-card p-6 border-b-4 border-b-accent">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-muted-foreground">Tổng đơn hàng</h3>
            <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>
          <div className="text-3xl font-bold mb-1">{orderCount.toLocaleString()}</div>
          <p className="text-sm text-green-500 flex items-center gap-1">
            <TrendingUp className="w-4 h-4" /> Giao dịch thành công
          </p>
        </div>
        
        <div className="glass-card p-6 border-b-4 border-b-amber-500">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-muted-foreground">Doanh thu tổng</h3>
            <div className="w-10 h-10 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
              <AlertCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="text-2xl font-bold mb-1">
            {(totalRevenue._sum.totalAmount || 0).toLocaleString('vi-VN')} ₫
          </div>
          <p className="text-sm text-muted-foreground">Toàn hệ thống</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <Users className="w-5 h-5" /> Người dùng mới nhất
          </h2>
          <div className="glass-card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-muted/50 text-sm">
                  <th className="p-4 font-semibold">Tên / Email</th>
                  <th className="p-4 font-semibold">Vai trò</th>
                  <th className="p-4 font-semibold">Ngày tham gia</th>
                </tr>
              </thead>
              <tbody>
                {recentUsers.map((u) => (
                  <tr key={u.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors text-sm">
                    <td className="p-4">
                      <div className="font-medium">{u.name}</div>
                      <div className="text-xs text-muted-foreground">{u.email}</div>
                    </td>
                    <td className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        u.role === 'ADMIN' ? 'bg-red-500/10 text-red-500' : 
                        u.role === 'SELLER' ? 'bg-primary/10 text-primary' : 'bg-muted text-muted-foreground'
                      }`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="p-4 text-muted-foreground">
                      {new Date(u.createdAt).toLocaleDateString('vi-VN')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-6">
          <h2 className="text-xl font-bold flex items-center gap-2">
            <ShoppingBag className="w-5 h-5" /> Đơn hàng gần đây
          </h2>
          <div className="glass-card overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b bg-muted/50 text-sm">
                  <th className="p-4 font-semibold">Mã đơn</th>
                  <th className="p-4 font-semibold">Khách hàng</th>
                  <th className="p-4 font-semibold">Tổng tiền</th>
                </tr>
              </thead>
              <tbody>
                {recentOrders.map((o) => (
                  <tr key={o.id} className="border-b last:border-0 hover:bg-muted/30 transition-colors text-sm">
                    <td className="p-4 font-mono text-xs">{o.id.substring(0, 8)}...</td>
                    <td className="p-4 font-medium">{o.user?.name || "Khách"}</td>
                    <td className="p-4 font-bold text-primary">
                      {o.totalAmount.toLocaleString('vi-VN')} ₫
                    </td>
                  </tr>
                ))}
                {recentOrders.length === 0 && (
                  <tr>
                    <td colSpan={3} className="p-12 text-center text-muted-foreground">
                      Chưa có đơn hàng nào được ghi nhận.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
