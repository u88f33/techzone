import Link from "next/link";

export default function Wishlist() {
    return (
        <div>
            <h1 className="bg-amber-700 text-white p-10 rounded-xl text-center">WishList</h1>
            <br /><br />
            <Link href={"/"}>Home</Link>
        </div>
    )
}