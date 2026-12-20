"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

export default function SingleProduct() {
    const { id } = useParams();

    return (
        <>
            <h1 className="text-4xl text-red-500">Product: { id }</h1>
            <Link href={"/"} className="cursor-pointer">Home</Link>
        </>
    )
}