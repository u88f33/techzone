import ProductDetails from "@/components/products/ProductDetails";
import { getProductById } from "@/lib/api";
import { notFound } from 'next/navigation';
import Link from "next/link";

export default async function Page( { params } ) {
    const { id } = await params;

    let product;

    try {
        product = await getProductById(id);
    } catch (error) {
        console.error("Product fetching error:", error);
        notFound();
    }

    if (!product || !product.id) {
        notFound();
    }

    return (
        <>
            <ProductDetails product={product} />
        </>
    )
}