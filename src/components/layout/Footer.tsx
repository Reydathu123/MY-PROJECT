import Link from 'next/link';
import { Store } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-white dark:bg-zinc-950 border-t py-12 mt-auto">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-4">
          <Link href="/" className="flex items-center gap-2">
            <div className="bg-primary text-white p-1.5 rounded-lg">
              <Store className="w-4 h-4" />
            </div>
            <span className="text-lg font-bold">MarketSpace</span>
          </Link>
          <p className="text-sm text-muted-foreground">
            Nền tảng thương mại điện tử hàng đầu mang đến sản phẩm chất lượng với trải nghiệm mua sắm đẳng cấp.
          </p>
        </div>
        
        <div>
          <h3 className="font-semibold mb-4">Mua sắm</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/categories/electronics" className="hover:text-primary transition-colors">Điện tử</Link></li>
            <li><Link href="/categories/clothing" className="hover:text-primary transition-colors">Quần áo</Link></li>
            <li><Link href="/categories/home" className="hover:text-primary transition-colors">Nhà cửa & Đời sống</Link></li>
            <li><Link href="/categories/sports" className="hover:text-primary transition-colors">Thể thao</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Bán hàng</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/seller/register" className="hover:text-primary transition-colors">Trở thành Người bán</Link></li>
            <li><Link href="/seller/dashboard" className="hover:text-primary transition-colors">Trang quản lý Bán hàng</Link></li>
            <li><Link href="/seller/guidelines" className="hover:text-primary transition-colors">Quy định Bán hàng</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold mb-4">Hỗ trợ</h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link href="/help" className="hover:text-primary transition-colors">Trung tâm Hỗ trợ</Link></li>
            <li><Link href="/contact" className="hover:text-primary transition-colors">Liên hệ</Link></li>
            <li><Link href="/returns" className="hover:text-primary transition-colors">Đổi trả hàng</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
        <p>&copy; {new Date().getFullYear()} MarketSpace. Đã đăng ký bản quyền.</p>
      </div>
    </footer>
  );
}
