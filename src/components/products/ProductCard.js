"use client";

import {
    Heart,
    ShoppingCart,
    View
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch, useSelector } from "react-redux";
import { addToCart } from "@/redux/features/cart/cartSlice";


function ProductCard({ product }) {

  const dispatch = useDispatch();

  function handleAddToCart() {
    dispatch(
      addToCart({
        ...product,
        quantity: 1,
      })
    );
  }

  return (
            <div
              key={product.id}
              className="group overflow-hidden rounded-xl border border-neutral-200 bg-white transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-700 dark:bg-neutral-800"
            >
                <div>
                    {/* Product Image */}
                    <div className="relative aspect-square overflow-hidden bg-neutral-100 dark:bg-neutral-800">

                        <Image
                          src={product.thumbnail}
                          alt={product.title}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                          className="object-cover transition duration-500 group-hover:scale-105"
                        />

                        {/* Wishlist Button */}
                        <button
                          type="button"
                          aria-label={`Add ${product.name} to wishlist`}
                          className="absolute right-3 top-3 z-5 flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-700 shadow-sm transition cursor-pointer hover:bg-red-50 hover:text-red-500"
                        >
                        <Heart size={18} />
                        </button>
                        <div className="absolute flex inset-0 bg-neutral-900/70 items-center transition duration-200 justify-center w-full invisible group-hover:visible">
                            <Link
                              href={`/products/${product.id}`} 
                              className="bg-white px-4 py-2 text-sm font-medium rounded-xl hover:bg-blue-600 hover:text-white duration-200 cursor-pointer"
                            >
                            View Details
                            </Link>
                        </div>
                    </div>
                </div>

              {/* Product Information */}
              <div className="p-3 sm:p-4">

                <p className="text-xs text-neutral-500 dark:text-neutral-200">
                  {product.category}
                </p>

                <h3 className="mt-1 line-clamp-1 text-sm font-semibold text-neutral-900 dark:text-white sm:text-base">
                  {product.title}
                </h3>

                {/* Price */}
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  <span className="text-base font-bold text-neutral-900 dark:text-white">
                    Rs.{product.price}
                  </span>
                </div>

                {/* View Details */}
                <Link
                    href={`/products/${ product.id }`}
                    className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-secondary px-3 py-2.5 text-xs font-semibold cursor-pointer text-white transition hover:bg-primary lg:hidden"
                >
                  <View size={16} />
                  View Details
                </Link>

                {/* Add to Cart Button */}
                <button
                  className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-xs font-semibold cursor-pointer text-white transition hover:bg-blue-700 sm:text-sm lg:mt-4"
                  onClick={ handleAddToCart }
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </button>

              </div>
            </div>
  )
}

export default ProductCard