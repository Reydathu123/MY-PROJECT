import { prisma } from "./prisma";
import bcrypt from "bcryptjs";

export async function seedDatabase() {
  const productCount = await prisma.product.count();
  
  if (productCount > 0) {
    return;
  }

  // Lấy một admin user hoặc tạo một người bán mặc định
  let seller = await prisma.user.findFirst({
    where: { role: 'SELLER' }
  });

  if (!seller) {
    const hashedPassword = await bcrypt.hash("password123", 12);
    seller = await prisma.user.create({
      data: {
        name: "Người bán MarketSpace",
        email: "seller@marketspace.vn",
        password: hashedPassword,
        role: 'SELLER'
      }
    });
  }

  // Tạo thêm một Admin nếu chưa có
  const admin = await prisma.user.findUnique({
    where: { email: "admin@marketspace.vn" }
  });

  if (!admin) {
    const hashedAdminPassword = await bcrypt.hash("admin123", 12);
    await prisma.user.create({
      data: {
        name: "Quản trị viên",
        email: "admin@marketspace.vn",
        password: hashedAdminPassword,
        role: 'ADMIN'
      }
    });
  }

  console.log("Seeding database...");

  const electronics = await prisma.category.create({
    data: {
      name: "Điện tử",
      imageUrl: "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=500&q=80",
    },
  });

  const fashion = await prisma.category.create({
    data: {
      name: "Thời trang",
      imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=500&q=80",
    },
  });

  const home = await prisma.category.create({
    data: {
      name: "Nhà cửa",
      imageUrl: "https://images.unsplash.com/photo-1484101403633-562f891dc89a?w=500&q=80",
    },
  });

  const sports = await prisma.category.create({
    data: {
      name: "Thể thao",
      imageUrl: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=500&q=80",
    },
  });

  const products = [
    {
      title: "Tai nghe chống ồn không dây",
      description: "Tai nghe cao cấp với công nghệ chống ồn chủ động và thời lượng pin 40 giờ.",
      price: 6900000,
      imageUrl: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&q=80",
      categoryId: electronics.id,
      stock: 50,
      sellerId: seller.id
    },
    {
      title: "Đồng hồ thông minh Series X",
      description: "Đồng hồ thông minh hiện đại với khả năng theo dõi sức khỏe và GPS tích hợp.",
      price: 8500000,
      imageUrl: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500&q=80",
      categoryId: electronics.id,
      stock: 30,
      sellerId: seller.id
    },
    {
      title: "Balo da tối giản",
      description: "Balo làm từ da thật, thiết kế thanh lịch cho công việc và du lịch.",
      price: 2500000,
      imageUrl: "https://images.unsplash.com/photo-1491637639811-60e2756cc1c7?w=500&q=80",
      categoryId: fashion.id,
      stock: 20,
      sellerId: seller.id
    },
    {
      title: "Bàn phím cơ không dây",
      description: "Bàn phím cơ với switch êm ái và đèn nền RGB tùy chỉnh.",
      price: 3200000,
      imageUrl: "https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&q=80",
      categoryId: electronics.id,
      stock: 15,
      sellerId: seller.id
    },
  ];

  for (const product of products) {
    await prisma.product.create({
      data: product,
    });
  }

  console.log("Database seeded successfully!");
}
