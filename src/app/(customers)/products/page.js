import ProductCard from "@/components/products/ProductCard";
import { getAllProducts } from "@/lib/api";

export default async function ProductsPage() {
  let products = [];
  let totalProducts = 0;
  let error = false;

  try {
    const data = await getAllProducts();

    products = data.products;
    totalProducts = data.total;
  } catch (err) {
    console.error("Products fetching error:", err);
    error = true;
  }

  return (
    <main className="min-h-screen bg-white py-12 dark:bg-neutral-950">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Page Heading */}
        <div className="mb-10">
          <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-600">
            Explore Our Collection
          </p>

          <h1 className="text-3xl font-bold text-neutral-900 dark:text-white sm:text-4xl">
            All Products
          </h1>

          <p className="mt-1 max-w-2xl text-sm leading-6 text-neutral-500 dark:text-neutral-400">
            Discover our collection of smartphones, laptops,
            accessories, and the latest technology.
          </p>

          {!error && (
            <p className="mt-4 text-sm text-neutral-500 dark:text-neutral-400">
              Showing {products.length} of {totalProducts} products
            </p>
          )}
        </div>

        {/* Products Grid */}
        {error ? (
          <div className="rounded-xl flex items-center justify-center border border-red-200 bg-red-50 p-6 text-center dark:border-red-900 dark:bg-red-950/30">
            <p className="font-medium text-red-600 dark:text-red-400">
              Unable to load products.
            </p>

            <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
              Please try again later.
            </p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">

            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
              />
            ))}

          </div>
        ) : (
          <div className="rounded-xl bg-neutral-100 p-8 text-center dark:bg-neutral-900">
            <p className="text-neutral-600 dark:text-neutral-400">
              No products found.
            </p>
          </div>
        )}

      </div>
    </main>
  );
}
