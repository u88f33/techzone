import ProductCard from "@/components/products/ProductCard";
import CategoriesFilter from "@/components/products/CategoryFilter";

import {
  getAllProducts,
  getAllCategories,
  getProductsByCategory,
} from "@/lib/api";

export default async function ProductsPage({ searchParams }) {
    const { category, sort, minPrice, maxPrice } = await searchParams;

    let products = [];
    let categories = [];

    try {
        const categoriesData = await getAllCategories();
        categories = categoriesData;

        if (category) {
            const data = await getProductsByCategory(category);
            products = data.products;
        } else {
            const data = await getAllProducts();
            products = data.products;
        }

        // Sort products by price
        if (sort === "price-asc") {
            products.sort((a, b) => a.price - b.price);
        }

        if (sort === "price-desc") {
            products.sort((a, b) => b.price - a.price);
        }

        if ( minPrice || maxPrice ) {
          let minPriceInt = Number(minPrice) || 0;
          let maxPriceInt = Number(maxPrice) || Infinity;

          if (sort === "price-asc") {
            products = products.filter( 
              product => ( product.price >= minPriceInt && product.price <= maxPriceInt ) 
            ).sort((a, b) => a.price - b.price);
          }

          if (sort === "price-desc") {
            products = products.filter( 
              product => ( product.price >= minPriceInt && product.price <= maxPriceInt ) 
            ).sort((a, b) => b.price - a.price);
          }

        }

    } catch (error) {
        console.error("Products fetching error:", error);
    }

  return (
    <>
      <main className="mx-auto min-h-screen container px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            {category
              ? category.replaceAll("-", " ").replace(/\b\w/g, char => char.toUpperCase())
              : "All Products"}
          </h1>

          <p className="mt-2 text-sm text-neutral-500">
            {products.length} products found
          </p>
        </div>

        <CategoriesFilter
            categories={categories}
            selectedCategory={category || ""}
            selectedSort={sort || ""}
        />

        {products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}
          </div>
        ) : (
          <div className="py-16 text-center">
            <h2 className="text-xl font-semibold">
              No products found
            </h2>

            <p className="mt-2 text-neutral-500">
              Try selecting another category.
            </p>
          </div>
        )}
      </main>
    </>
  );
}