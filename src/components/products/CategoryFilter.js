"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
    Filter,
    ArrowUpDown,
    ChevronDown,
    X,
    Check,
} from "lucide-react";

export default function CategoriesFilter({
    categories = [],
    selectedCategory = "",
    selectedSort = "",
}) {
    const router = useRouter();

    const [showSidebar, setShowSidebar] = useState(false);
    const [showSortMenu, setShowSortMenu] = useState(false);

    // Temporary category selection inside sidebar
    const [category, setCategory] = useState(selectedCategory);

    // Update URL query parameters
    function updateURL(newCategory, newSort) {
        const params = new URLSearchParams();

        if (newCategory) {
            params.set("category", newCategory);
        }

        if (newSort) {
            params.set("sort", newSort);
        }

        const query = params.toString();

        router.push(query ? `/products?${query}` : "/products");
    }

    // Desktop category selection
    function handleCategoryChange(event) {
        updateURL(event.target.value, selectedSort);
    }

    // Apply mobile category filter
    function handleApplyFilter() {
        updateURL(category, selectedSort);
        setShowSidebar(false);
    }

    // Sort products
    function handleSort(sortValue) {
        updateURL(selectedCategory, sortValue);
        setShowSortMenu(false);
    }

    const sortOptions = [
        {
            label: "Price: Low to High",
            value: "price-asc",
        },
        {
            label: "Price: High to Low",
            value: "price-desc",
        },
    ];

    return (
        <>
            {/* Desktop Filter */}
            <div className="mb-8 hidden rounded-xl dark:border-neutral-700 dark:bg-neutral-800 sm:block">

                <h2 className="mb-4 text-lg font-semibold text-neutral-900 dark:text-white">
                    Filter Products
                </h2>

                <div className="flex gap-3">
                    <div className="bg-neutral-100 border border-neutral-300 p-4 rounded-xl">
                        <div className="w-full">
                            <label
                                htmlFor="category-filter"
                                className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                            >
                                Select Category
                            </label>

                            <div className="relative">
                                <select
                                    id="category-filter"
                                    value={selectedCategory}
                                    onChange={handleCategoryChange}
                                    className="w-full cursor-pointer appearance-none rounded-lg border border-neutral-300 bg-white px-4 py-3 pr-10 text-sm text-neutral-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-neutral-600 dark:bg-neutral-900 dark:text-white"
                                >
                                    <option value="">All Products</option>

                                    {categories.map((item) => (
                                        <option key={item} value={item}>
                                            {item.replaceAll("-", " ").replace(/\b\w/g, char => char.toUpperCase())}
                                        </option>
                                    ))}
                                </select>

                                <ChevronDown
                                    size={20}
                                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-blue-600"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="bg-neutral-100 border border-neutral-300 p-4 rounded-xl flex items-center justify-center">

                        <div className="w-full relative">
                            <label
                                htmlFor="category-filter"
                                className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                            >
                                Sort by Price
                            </label>
                            <button
                                onClick={() => setShowSortMenu(prev => !prev)}
                                className="flex relative w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-medium text-neutral-800 transition hover:border-blue-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                            >
                                <ArrowUpDown size={18} className="text-blue-600" />
                                Price
                                <ChevronDown size={16} />
                            </button>

                            {/** Desktop Sory by Price Option */}
                            {
                                showSortMenu && 
                                <div className="absolute w-60 top-full left-0 z-300 bg-white p-1 border border-neutral-400 rounded-md">
                                {
                                    sortOptions.map((option) => (
                                        <button
                                            key={option.value}
                                            onClick={() => handleSort(option.value)}
                                            className="flex w-full items-center justify-between cursor-pointer px-4 py-3 text-left text-sm text-neutral-700 transition hover:bg-blue-50 dark:text-neutral-200 dark:hover:bg-neutral-700"
                                        >
                                            {option.label}

                                            {selectedSort === option.value && (
                                                <Check size={17} className="text-blue-600" />
                                            )}
                                        </button>
                                    ))
                                }
                                </div>
                            }
                        </div>
                    
                    </div>
                </div>
            </div>

            {/* Mobile Filter and Sort */}
            <div className="mb-6 flex items-center justify-between gap-3 sm:hidden">

                {/* Filter Button */}
                <button
                    onClick={() => {
                        setCategory(selectedCategory);
                        setShowSidebar(true);
                    }}
                    className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-medium text-neutral-800 transition hover:border-blue-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                >
                    <Filter size={18} className="text-blue-600" />
                    Filter
                </button>

                <div className="relative flex-1 z-3000">

                    <button
                        onClick={() => setShowSortMenu(prev => !prev)}
                        className="flex w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-3 text-sm font-medium text-neutral-800 transition hover:border-blue-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                    >
                        <ArrowUpDown size={18} className="text-blue-600" />
                        Sort
                        <ChevronDown size={16} />
                    </button>

                    {/** Mobile Sort by Price Option */}
                    {showSortMenu && (
                        <div className="absolute z-1000 right-0 top-full mt-2 w-52 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-lg dark:border-neutral-700 dark:bg-neutral-800">

                            {sortOptions.map((option) => (
                                <button
                                    key={option.value}
                                    onClick={() => handleSort(option.value)}
                                    className="flex w-full items-center justify-between px-4 py-3 text-left text-sm text-neutral-700 transition hover:bg-blue-50 dark:text-neutral-200 dark:hover:bg-neutral-700"
                                >
                                    {option.label}

                                    {selectedSort === option.value && (
                                        <Check size={17} className="text-blue-600" />
                                    )}
                                </button>
                            ))}

                            <button
                                onClick={() => handleSort("")}
                                className="w-full border-t border-neutral-200 px-4 py-3 text-left text-sm text-blue-600 hover:bg-blue-50 dark:border-neutral-700 dark:hover:bg-neutral-700"
                            >
                                Clear sorting
                            </button>

                        </div>
                    )}
                </div>
            </div>

            {/* Mobile Filter Sidebar */}
            {showSidebar && (
                <div className="fixed inset-0 z-300 sm:hidden">

                    {/* Overlay */}
                    <div
                        onClick={() => setShowSidebar(false)}
                        className="absolute inset-0 bg-black/50"
                    />

                    {/* Sidebar */}
                    <aside className="absolute right-0 top-0 z-4000 flex h-full w-[85%] max-w-sm flex-col bg-white shadow-xl dark:bg-neutral-900">

                        {/* Sidebar Header */}
                        <div className="flex items-center justify-between border-b border-neutral-200 p-5 dark:border-neutral-700">

                            <h2 className="text-lg font-semibold text-neutral-900 dark:text-white">
                                Filter Products
                            </h2>

                            <button
                                onClick={() => setShowSidebar(false)}
                                aria-label="Close filter sidebar"
                                className="rounded-lg p-2 text-neutral-500 transition hover:bg-neutral-100 dark:hover:bg-neutral-800"
                            >
                                <X size={22} />
                            </button>
                        </div>

                        {/* Sidebar Content */}
                        <div className="flex-1 p-5">

                            <label
                                htmlFor="mobile-category-filter"
                                className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                            >
                                Select Category
                            </label>

                            <div className="relative">

                                <select
                                    id="mobile-category-filter"
                                    value={category}
                                    onChange={(event) => setCategory(event.target.value)}
                                    className="w-full cursor-pointer appearance-none rounded-lg border border-neutral-300 bg-white px-4 py-3 pr-10 text-sm text-neutral-800 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                                >
                                    <option value="">All Products</option>

                                    {categories.map((item) => (
                                        <option key={item} value={item}>
                                            {item.replaceAll("-", " ").replace(/\b\w/g, char => char.toUpperCase())}
                                        </option>
                                    ))}
                                </select>

                                <ChevronDown
                                    size={20}
                                    className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-blue-600"
                                />

                            </div>
                        </div>

                        {/* Sidebar Footer */}
                        <div className="flex gap-3 border-t border-neutral-200 p-5 dark:border-neutral-700">

                            <button
                                onClick={() => setCategory("")}
                                className="flex-1 rounded-lg border border-neutral-300 px-4 py-3 text-sm font-medium text-neutral-700 dark:border-neutral-700 dark:text-white"
                            >
                                Reset
                            </button>

                            <button
                                onClick={handleApplyFilter}
                                className="flex-1 rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                            >
                                Apply Filter
                            </button>

                        </div>
                    </aside>
                </div>
            )}
        </>
    );
}