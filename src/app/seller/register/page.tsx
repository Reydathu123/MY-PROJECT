import Link from "next/link";
import { Store, ArrowRight, ShieldCheck, TrendingUp, Globe } from "lucide-react";
import { upgradeToSeller } from "@/lib/actions/seller";

export default function SellerRegisterPage() {
  return (
    <div className="flex-1 flex items-center justify-center py-24 px-4 bg-muted/30">
      <div className="w-full max-w-2xl">
        <div className="flex justify-center mb-8">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary text-white p-2 rounded-xl">
              <Store className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
              MarketSpace
            </span>
          </Link>
        </div>

        <div className="glass-card p-10">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-primary/10 text-primary text-sm font-bold uppercase tracking-wider">
              Kênh Người Bán
            </div>
            <h1 className="text-4xl font-extrabold mb-4">Trở thành Người bán chuyên nghiệp</h1>
            <p className="text-muted-foreground text-lg">Tiếp cận hàng triệu khách hàng và phát triển doanh nghiệp của bạn ngay hôm nay.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto mb-4">
                <Globe className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-1">Toàn cầu</h3>
              <p className="text-xs text-muted-foreground">Bán hàng mọi nơi</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center text-secondary mx-auto mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-1">An toàn</h3>
              <p className="text-xs text-muted-foreground">Thanh toán bảo mật</p>
            </div>
            <div className="text-center p-4">
              <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center text-accent mx-auto mb-4">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="font-bold mb-1">Tăng trưởng</h3>
              <p className="text-xs text-muted-foreground">Phân tích chuyên sâu</p>
            </div>
          </div>

          <form action={upgradeToSeller}>
            <button className="w-full h-16 bg-primary text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-primary-hover transition-all text-xl shadow-xl shadow-primary/20">
              Bắt đầu bán hàng ngay <ArrowRight className="w-6 h-6" />
            </button>
          </form>

          <div className="mt-8 text-center text-sm text-muted-foreground">
            Bằng cách nhấn nút, bạn đồng ý với <Link href="#" className="font-semibold text-primary hover:underline">Điều khoản Người bán</Link> và <Link href="#" className="font-semibold text-primary hover:underline">Chính sách của chúng tôi</Link>.
          </div>
        </div>
      </div>
    </div>
  );
}
