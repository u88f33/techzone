import Link from "next/link"

export default function NotFound() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center dark:bg-neutral-800 dark:text-white">
      <h1 className="text-red-600 text-8xl mb-4">Product not found</h1>
      <p className="text-neutral-500 text-md">The Product you looking for do not exist.</p>
      <Link href={"/products"} className="rounded-xl text-md px-4 py-2 bg-blue-600 text-white mt-6">
        Browse Products
      </Link>
    </section>
  )
}