"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import ThemeToggle from "@/components/theme/ThemeToggle";
import {
    Search,
    Heart,
    ShoppingCart,
    Menu,
    X,
    User
} from "lucide-react";
import {
    searchProducts
} from "@/lib/api";

export default function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [ mobileSearchOpen, setMobileSearchOpen ] = useState( false );
    const [search, setSearch] = useState("");
    const [searchedProducts, setSearchedProducts] = useState( [] );

    const router = useRouter();

    const dispatch = useDispatch();

    // Get cart items from Redux
    const cartItems = useSelector((state) => state.cart.items);

    useEffect(() => {

        if ( search === "" ) {
            setSearchedProducts([]);
        }

        async function productSearching() {

            try {

                const fetchProduct = await searchProducts(search);

                setSearchedProducts(fetchProduct.products);

            } catch (error) {

                console.error("Error searching products:", error);

            }

        }

        if (search.trim()) {
            productSearching();
        } else {
            setSearchedProducts([]);
        }

    }, [search, setSearchedProducts]);

    // Calculate total cart quantity
    const cartCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );


    // Handle search submission
    const handleSearch = (e) => {
        e.preventDefault();

        if (!search.trim()) return;

        router.push(`/products?q=${encodeURIComponent(search.trim())}`);

        setSearch("");
    };

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "/products" },
        { name: "Contact Us", href: "/contact" }
    ];

    return (
        <header className="min-w-full sticky top-0 z-50 bg-white text-neutral-200 md:px-6 border-b border-neutral-400 dark:bg-neutral-800">

            <div className="container mx-auto">

                {/* Main Navbar */}
                <div className="w-full flex h-20 items-center justify-between gap-2 max-sm:pr-3">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="shrink-0 text-2xl font-bold tracking-tight text-blue-600 pl-4"
                    >
                        Tech<span className="text-neutral-900 dark:text-neutral-200">Zone.</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-6 lg:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-neutral-800 transition-colors dark:text-neutral-200 hover:text-blue-600"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>


                    {/* Desktop Search */}
                    <div className="flex flex-col relative">
                        <div>
                            <form
                                onSubmit={handleSearch}
                                className="hidden relative max-w-md flex-1 items-center rounded-full border border-neutral-200 bg-neutral-50 px-4 focus-within:border-blue-500 sm:flex"
                            >
                                <Search size={18} className="text-neutral-400" />

                                <input
                                    type="search"
                                    placeholder="Search electronics..."
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    className="w-full px-3 py-2.5 text-black text-sm outline-none"
                                />

                            </form>
                        </div>
                        {
                            searchedProducts ?
                            (<div className="w-80 overflow-y-auto bg-neutral-50 max-h-120 rounded-lg absolute top-full left-0 mt-1 max-sm:hidden">
                                {
                                    searchedProducts.map( product => {
                                        return (
                                            <Link href={`/products/${product.id}`} key={product.id} onClick={ () => {
                                                setSearch("");
                                                setSearchedProducts([]);
                                            } }>
                                                <div className="flex gap-2 items-center p-2">
                                                    <div className="border border-neutral-300 size-10 rounded-md">
                                                        <Image 
                                                            src={product.thumbnail}
                                                            alt={product.title}
                                                            width={50}
                                                            height={50}
                                                        />
                                                    </div>
                                                    <div>
                                                        <h1 className="text-sm text-neutral-800 font-medium">{product.title}</h1>
                                                        <h2 className="text-xs text-blue-600 font-medium">{product.price}</h2>
                                                    </div>
                                                </div>
                                            </Link>
                                        )
                                    } )
                                }
                            </div>) : (<div className="w-80 p-2 flex justify-center border border-neutral-300 rounded-lg items-center gap-4 overflow-y-auto bg-neutral-50 max-h-120 absolute top-full left-0 mt-1 max-sm:hidden">
                            <X className="bg-red-600 p-1 rounded-full text-white" /><span className="inline-block text-red-600">Unable to Fetch Data</span>
                            </div>)
                        }
                    </div>

                    {/* Action Icons */}
                    <div className="flex shrink-0 items-center gap-4">

                        <Link
                            href="/wishlist"
                            aria-label="Wishlist"
                            className="text-neutral-800 transition-colors dark:text-neutral-200 hover:text-blue-600"
                        >
                            <Heart size={21} />
                        </Link>

                        <Link
                            href="/cart"
                            aria-label="Shopping cart"
                            className="relative text-neutral-800 transition-colors hover:text-blue-600 dark:text-neutral-200"
                        >
                            <ShoppingCart size={22} />

                            {cartCount > 0 && (
                                <span className="absolute -right-2 -top-2 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1 text-xs font-semibold text-white">
                                    {cartCount}
                                </span>
                            )}
                        </Link>

                        <button
                            aria-label="search"
                            className="text-neutral-700 transition-colors hover:text-blue-600 dark:text-neutral-200 sm:hidden"
                            onClick={() => setMobileSearchOpen( prev => !prev )}
                        >
                            <Search size={21} />
                        </button>


                        <Link
                            href="/account"
                            aria-label="Wishlist"
                            className="text-neutral-700 transition-colors dark:text-neutral-200 hover:text-blue-600"
                        >
                            <User size={21} className="mr-2" />
                        </Link>

                        <ThemeToggle classes="max-sm:hidden" />

                        {/* Mobile Menu Button */}
                        <button
                            type="button"
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            aria-label="Toggle navigation menu"
                            aria-expanded={isMenuOpen}
                            className="text-neutral-700 lg:hidden"
                        >
                            {isMenuOpen ? (
                                <X size={24} className="p-0.5 bg-red-500 text-white rounded border-0" />
                            ) : (
                                <Menu size={24} />
                            )}
                        </button>

                    </div>
                </div>

                {/* Mobile Search */}
                <form
                    onSubmit={handleSearch}
                    className={`top-0 mb-3 flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-4 mx-2 ${ mobileSearchOpen ? "flex":"hidden" }`}
                >
                    <Search size={18} className="text-neutral-400" />

                    <input
                        type="search"
                        placeholder="Search electronics..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full bg-transparent px-3 py-2.5 text-sm outline-none text-black"
                    />
                </form>
                {
                    searchedProducts ? 
                    (<div className="w-full overflow-y-auto border border-neutral-300 bg-white max-h-120 absolute top-full left-0 sm:hidden">
                        {
                            searchedProducts.map( product => {
                                return (
                                    <Link href={`/products/${product.id}`} key={product.id} onClick={ () => {
                                        setSearch("");
                                        setSearchedProducts([]);
                                    } }>
                                        <div className="flex gap-2 items-center p-2">
                                            <div className="border border-neutral-300 size-10 rounded-md">
                                                <Image 
                                                    src={product.thumbnail}
                                                    alt={product.title}
                                                    width={50}
                                                    height={50}
                                                />
                                            </div>
                                            <div>
                                                <h1 className="text-sm text-neutral-800 font-medium">{product.title}</h1>
                                                <h2 className="text-xs text-blue-600 font-medium">{product.price}</h2>
                                            </div>
                                        </div>
                                    </Link>
                                )
                            } )
                        }
                    </div>) : (<div className="w-full flex items-center justify-center gap-2 py-3 px-1 text-red-600 overflow-y-auto border border-neutral-300 bg-white max-h-120 absolute top-full left-0 sm:hidden">
                            <X className="bg-red-600 p-1 rounded-full text-white" /><span className="inline-block">Unable to Fetch Data</span>
                        </div>)
                }

                {/* Mobile Navigation */}
                {isMenuOpen && (
                    <nav className="absolute left-0 bg-white w-full flex flex-col border-t border-neutral-700 lg:hidden">

                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                onClick={() => setIsMenuOpen(false)}
                                className="p-3 text-sm font-medium text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-blue-600 dark:bg-neutral-800 dark:text-neutral-200"
                            >
                                {link.name}
                            </Link>
                        ))}

                        <div className="text-neutral-800 p-3 flex justify-between items-center dark:bg-neutral-800 dark:text-neutral-200 max-sm:text-sm">
                            <span>Change Theme</span>
                            <ThemeToggle classes="sm:hidden" />
                        </div>

                    </nav>
                )}

            </div>
        </header>
    );
}
