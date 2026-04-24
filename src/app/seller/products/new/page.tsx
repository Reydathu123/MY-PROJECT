import { prisma } from "@/lib/prisma";
import { createProduct } from "@/lib/actions/product";
import { ArrowLeft, Save, Image as ImageIcon } from "lucide-react";
import Link from "next/link";

export default async function NewProductPage() {
  const categories = await prisma.category.findMany();

  return (
    <div className="container mx-auto px-4 py-12 max-w-3xl">
      <Link href="/seller/dashboard" className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-8 transition-colors">
        <ArrowLeft className="w-4 h-4" /> Quay lại trang quản lý
      </Link>

      <div className="mb-10">
        <h1 className="text-3xl font-bold mb-2">Thêm sản phẩm mới</h1>
        <p className="text-muted-foreground">Điền thông tin chi tiết để bắt đầu bán sản phẩm của bạn</p>
      </div>

      <form action={createProduct} className="space-y-8">
        <div className="glass-card p-8 space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-semibold">Tên sản phẩm</label>
            <input 
              name="title" 
              required 
              placeholder="VD: Tai nghe Sony WH-1000XM5" 
              className="w-full h-12 px-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-shadow"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="text-sm font-semibold">Giá bán (₫)</label>
              <input 
                name="price" 
                type="number" 
                required 
                placeholder="0" 
                className="w-full h-12 px-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-shadow"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold">Số lượng trong kho</label>
              <input 
                name="stock" 
                type="number" 
                required 
                placeholder="10" 
                className="w-full h-12 px-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-shadow"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Danh mục</label>
            <select 
              name="categoryId" 
              required 
              className="w-full h-12 px-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-shadow"
            >
              <option value="">Chọn danh mục</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Link ảnh sản phẩm (Unsplash URL)</label>
            <div className="relative">
              <ImageIcon className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
              <input 
                name="imageUrl" 
                placeholder="https://images.unsplash.com/..." 
                className="w-full h-12 pl-12 pr-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-shadow"
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-semibold">Mô tả sản phẩm</label>
            <textarea 
              name="description" 
              required 
              rows={5} 
              placeholder="Mô tả chi tiết về tính năng, công dụng..." 
              className="w-full p-4 rounded-xl border bg-background focus:ring-2 focus:ring-primary/20 outline-none transition-shadow resize-none"
            ></textarea>
          </div>
        </div>

        <button 
          type="submit" 
          className="w-full h-14 bg-primary text-white rounded-2xl font-bold text-lg flex items-center justify-center gap-2 hover:bg-primary-hover transition-all shadow-lg shadow-primary/20"
        >
          <Save className="w-5 h-5" /> Đăng bán sản phẩm
        </button>
      </form>
    </div>
  );
}
