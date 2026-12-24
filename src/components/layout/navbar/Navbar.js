"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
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
import InputSearchProducts from "./SearchProducts";

export default function Navbar() {

    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [ mobileSearchOpen, setMobileSearchOpen ] = useState( false );

    // Get cart items from Redux
    const cartItems = useSelector((state) => state.cart.items);

    // Calculate total cart quantity
    const cartCount = cartItems.reduce(
        (total, item) => total + (item.quantity || 1),
        0
    );

    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Shop", href: "/products" },
        { name: "Contact Us", href: "/contact" }
    ];

    return (
        <header className="min-w-full sticky top-0 z-50 bg-white text-neutral-200 md:px-6 border-b border-neutral-400 dark:bg-neutral-800">

            <div className="container mx-auto overflow-hidden">

                {/* Main Navbar */}
                <div className="w-full flex h-20 items-center justify-between gap-2 max-sm:pr-3">

                    {/* Logo */}
                    <Link
                        href="/"
                        className="w-40 aspect-auto tracking-tight pl-4 overflow-hidden dark:bg-white dark:rounded-xl"
                    >
                        <Image 
                            src={`/media/images/logo/logo-bg-null.png`}
                            alt="Pazarghar Logo"
                            width={250}
                            height={50}
                            className="object-contain dark:h-12 dark:object-cover dark:rounded-xl"
                            quality={95}
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden items-center gap-6 lg:flex">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm font-medium text-neutral-800 transition-colors dark:text-neutral-200 hover:text-primary"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>


                    {/* Desktop Search */}
                    <InputSearchProducts
                        formContainerClasses={`hidden relative max-w-md flex-1 items-center rounded-full border border-neutral-200 bg-neutral-50 px-4 focus-within:border-blue-500 sm:flex`}
                        inputClasses={`w-full px-3 py-2.5 text-black text-sm outline-none`}
                        searchListClasses={`w-100 overflow-y-auto bg-neutral-50 max-h-120 rounded-lg absolute top-full left-0 mt-1 max-sm:hidden`}
                    />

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
                <InputSearchProducts
                    formContainerClasses={`top-0 mb-3 flex items-center rounded-full border border-neutral-200 bg-neutral-50 px-4 mx-2 ${ mobileSearchOpen ? "flex":"hidden" }`}
                    inputClasses={`w-full bg-transparent px-3 py-2.5 text-sm outline-none text-black`}
                    searchListClasses={`w-full overflow-y-auto border border-neutral-300 bg-white max-h-120 absolute top-full left-0 sm:hidden`}
                />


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
