import Link from 'next/link';

export default function Products() {
    return (
        <div>
            <h1 className="text-4xl bg-black m-2 p-10 w-full">Products</h1>
            <Link href={"/"}>Home</Link><br />
            <Link href={"/products/laptop123"} className='text-blue-500 cursor-pointer hover:underline px-4 py-2 rounded-xl bg-white'>Laptop</Link>
        </div>
    );
}
