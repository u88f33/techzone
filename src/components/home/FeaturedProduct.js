
"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingCart, Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Apple iPhone 16 Pro",
    category: "Smartphones",
    price: 1099,
    oldPrice: 1199,
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?w=600&q=85",
  },
  {
    id: 2,
    name: "Premium Wireless Headphones",
    category: "Audio",
    price: 149,
    oldPrice: 199,
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=85",
  },
  {
    id: 3,
    name: "Modern Smartwatch",
    category: "Wearables",
    price: 199,
    oldPrice: 249,
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=85",
  },
  {
    id: 4,
    name: "Premium Laptop",
    category: "Computers",
    price: 899,
    oldPrice: 999,
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=600&q=85",
  },
];

export default function FeaturedProducts() {
  return (
    <section id="deals" className="pb-10 bg-neutral-50 dark:bg-neutral-800">
      <div className="container mx-auto px-6">

        {/* Section Heading */}
        <div className="mb-6 flex items-center justify-between gap-3">
          <div>
                <h1 className="text-2xl sm:text-4xl font-bold text-neutral-800 dark:text-white">
                    Featured Products
                </h1>
          </div>

          <Link
            href="/products"
            className="shrink-0 text-sm font-semibold text-blue-600 transition hover:text-blue-700"
          >
            View All →
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4">

          {products.map((product) => (
            <div
              key={product.id}
              className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-800"
            >
              {/* Product Image */}
              <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />

                {/* Wishlist Button */}
                <button
                  type="button"
                  aria-label={`Add ${product.name} to wishlist`}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-700 shadow-sm transition hover:bg-red-50 hover:text-red-500"
                >
                  <Heart size={18} />
                </button>
              </div>

              {/* Product Information */}
              <div className="p-3 sm:p-4">

                <p className="text-xs text-neutral-500 dark:text-neutral-200">
                  {product.category}
                </p>

                <h3 className="mt-1 line-clamp-1 text-sm font-semibold text-neutral-900 dark:text-white sm:text-base">
                  {product.name}
                </h3>

                {/* Price */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-neutral-900 dark:text-white">
                    Rs.{product.price}
                  </span>
                </div>

                {/* Add to Cart Button */}
                <button
                  type="button"
                  className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-3 py-2.5 text-xs font-semibold text-white transition hover:bg-blue-700 sm:text-sm"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
