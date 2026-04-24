"use server";

import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";

export async function createOrder(data: {
  items: { productId: string; quantity: number; price: number }[];
  totalAmount: number;
}) {
  const session = await getServerSession(authOptions);

  if (!session?.user?.email) {
    throw new Error("You must be logged in to place an order");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email }
  });

  if (!user) {
    throw new Error("User not found");
  }

  const order = await prisma.order.create({
    data: {
      userId: user.id,
      totalAmount: data.totalAmount,
      status: "PAID", // Giả định thanh toán thành công cho demo
      items: {
        create: data.items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price,
        }))
      }
    }
  });

  return order;
}
