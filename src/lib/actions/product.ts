"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect } from "next/navigation";

export async function createProduct(formData: FormData) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    throw new Error("Bạn phải đăng nhập để thêm sản phẩm");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  });

  if (!user || user.role !== "SELLER") {
    // Nếu chưa là SELLER, có thể tự động nâng cấp hoặc báo lỗi. 
    // Ở đây ta báo lỗi để đảm bảo quy trình.
    throw new Error("Bạn cần đăng ký tài khoản người bán để thực hiện thao tác này");
  }

  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const price = parseFloat(formData.get("price") as string);
  const stock = parseInt(formData.get("stock") as string);
  const categoryId = formData.get("categoryId") as string;
  const imageUrl = formData.get("imageUrl") as string || "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80";

  await prisma.product.create({
    data: {
      title,
      description,
      price,
      stock,
      imageUrl,
      categoryId,
      sellerId: user.id,
    }
  });

  redirect("/seller/dashboard");
}
