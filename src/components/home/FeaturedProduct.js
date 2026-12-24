import Image from "next/image";
import Link from "next/link";
import { getFeaturedProducts } from "@/lib/api"
import { Heart, ShoppingCart, Star } from "lucide-react";
import ProductCard from "../products/ProductCard";

export default async function FeaturedProducts() {

  let featuredProducts = [];
  
  try {
    featuredProducts = await getFeaturedProducts();
    console.log(featuredProducts )
  } catch ( err ) {
    console.log( "Unable to load Featured Products" );
  }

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
            className="shrink-0 text-sm font-semibold text-primary transition hover:text-orange-700"
          >
            View All →
          </Link>
        </div>

        {/* Product Grid */}
        {featuredProducts.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">

            {featuredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>
        ) : (
          <p className="rounded-lg bg-neutral-100 p-6 text-center text-sm text-neutral-600 dark:bg-neutral-800 dark:text-neutral-300">
            Unable to load featured products. Please try again later.
          </p>
        )}

        </div>
    </section>
  );
}
