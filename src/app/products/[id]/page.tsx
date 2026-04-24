import { prisma } from '@/lib/prisma';
import ProductDetailsClient from './ProductDetailsClient';
import { notFound } from 'next/navigation';

export default async function ProductPage({ 
  params 
}: { 
  params: Promise<{ id: string }> 
}) {
  const { id } = await params;

  if (!id) {
    notFound();
  }

  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      category: true,
      seller: {
        select: {
          name: true,
          id: true,
        }
      }
    }
  });

  if (!product) {
    notFound();
  }

  // Transform database product to match client component expectations
  const transformedProduct = {
    ...product,
    rating: 4.8, // Mock rating since schema doesn't have it yet
    reviews: 124, // Mock reviews since schema doesn't have it yet
    features: [
      "Chống ồn chủ động (ANC)",
      "Pin 40 giờ",
      "Sạc nhanh",
      "Bluetooth 5.0",
      "Thiết kế êm ái"
    ], // Mock features for now
    seller: {
      id: product.sellerId || "default",
      name: product.seller?.name || "Người bán MarketSpace",
      rating: 4.9
    }
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <ProductDetailsClient product={transformedProduct} />
    </div>
  );
}
