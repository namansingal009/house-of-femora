'use client';
import Link from 'next/link';
import Image from 'next/image';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { useCartStore } from '@/store';
import toast from 'react-hot-toast';

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  compare_price?: number;
  images: string[];
  avg_rating?: number;
  review_count?: number;
  stock_quantity: number;
  is_featured?: boolean;
  short_description?: string;
  category_name?: string;
}

export default function ProductCard({ product }: { product: Product }) {
  const addItem = useCartStore((s) => s.addItem);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (product.stock_quantity <= 0) return toast.error('Out of stock');
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0] || '',
      quantity: 1,
      slug: product.slug,
    });
    toast.success('Added to cart!');
  };

  const discount = product.compare_price
    ? Math.round(((product.compare_price - product.price) / product.compare_price) * 100)
    : 0;

  return (
    <Link href={`/products/${product.slug}`} className="group card block overflow-hidden hover:-translate-y-1 transition-all duration-300">
      {/* IMAGE */}
      <div className="relative aspect-square bg-pink-50 overflow-hidden">
        {product.images[0] ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-pink-200 text-5xl">💍</div>
        )}
        {product.is_featured && (
          <span className="absolute top-3 left-3 badge bg-pink-400 text-white">New</span>
        )}
        {discount > 0 && (
          <span className="absolute top-3 right-3 badge bg-green-500 text-white">{discount}% off</span>
        )}
        {product.stock_quantity <= 0 && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="bg-gray-800 text-white text-xs font-semibold px-3 py-1.5 rounded-full">Out of Stock</span>
          </div>
        )}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 right-3 bg-white rounded-full p-2.5 shadow-md opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-200 text-pink-400 hover:bg-pink-400 hover:text-white"
          aria-label="Add to cart"
        >
          <ShoppingCart size={16} />
        </button>
      </div>

      {/* INFO */}
      <div className="p-4">
        {product.category_name && (
          <p className="text-xs text-pink-400 font-medium uppercase tracking-wide mb-1">{product.category_name}</p>
        )}
        <h3 className="text-sm font-semibold text-gray-800 line-clamp-2 mb-2 group-hover:text-pink-600 transition-colors">
          {product.name}
        </h3>
        {Number(product.avg_rating) > 0 && (
          <div className="flex items-center gap-1 mb-2">
            <Star size={12} className="fill-amber-400 text-amber-400" />
            <span className="text-xs text-gray-500">{Number(product.avg_rating).toFixed(1)} ({product.review_count})</span>
          </div>
        )}
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2">
            <span className="text-base font-bold text-pink-600">₹{product.price.toLocaleString('en-IN')}</span>
            {product.compare_price && (
              <span className="text-xs text-gray-400 line-through">₹{product.compare_price.toLocaleString('en-IN')}</span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
