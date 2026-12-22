import ProductDetails from "@/components/products/ProductDetails";
import { getProductById } from "@/lib/api";
import Link from "next/link";

export default async function Page( { params } ) {
    const { id } = await params;
    
    let product;

    try {
        product = await getProductById( id );

    } catch ( err ) {

    }

    return (
        <>
            <ProductDetails product={product} />
        </>
    )
}