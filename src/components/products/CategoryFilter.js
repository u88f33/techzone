"use client";

import { useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import PriceFilter from '@/components/products/PriceFilter';
import {
    Filter,
    ArrowUpDown,
    ChevronDown,
    X,
    Check,
} from "lucide-react";
import MobileFilterSidebar from "./MobileFilterSidebar";

export default function CategoriesFilter({
    categories = [],
    selectedCategory = "",
    selectedSort = "",
}) {

    const router = useRouter();

    const searchParams = useSearchParams();

    const [minPrice, setMinPrice] = useState(
        searchParams.get("minPrice") || ""
    );

    const [maxPrice, setMaxPrice] = useState(
        searchParams.get("maxPrice") || ""
    );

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

    function mobileFilterByPrice() {
        const params = new URLSearchParams(searchParams.toString());

        if (minPrice !== "") {
            params.set("minPrice", minPrice);
        } else {
            params.delete("minPrice");
        }

        if (maxPrice !== "") {
            
            let maxPriceVal = Number( maxPrice );
            let minPriceVal = Number( minPrice );

            if ( minPriceVal > maxPriceVal ) {
                setMaxPrice( "" );
                alert( "Maximum price must be smaller than Minimum price" );
                return false;
            }

            params.set("maxPrice", maxPrice);

        } else {
            params.delete("maxPrice");
        }

        router.push(`/products?${params.toString()}`);
    }

    // Apply mobile category and Price filter
    function handleApplyFilter() {
        updateURL(category, selectedSort);
        if ( minPrice || maxPrice ) {
            mobileFilterByPrice();
        }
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

                <div className="grid grid-cols-4 gap-3 items-start">
                    <div className="relative rounded-xl">
                        <div className="w-full">
                            <label
                                htmlFor="category-filter"
                                className="mb-3 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                            >
                                Select Category
                            </label>

                            <div className="relative">
                                <select
                                    id="category-filter"
                                    value={selectedCategory}
                                    onChange={handleCategoryChange}
                                    className="w-full cursor-pointer appearance-none rounded-lg border border-neutral-300 bg-white px-4 py-1.5 pr-10 text-sm text-neutral-800 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-neutral-600 dark:bg-neutral-900 dark:text-white"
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

                    <div className="flex">

                        <div className="w-full relative">
                            <label
                                htmlFor="category-filter"
                                className="mb-3 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                            >
                                Sort by Price
                            </label>
                            <button
                                onClick={() => setShowSortMenu(prev => !prev)}
                                className="flex relative w-full items-center justify-center gap-2 rounded-lg border border-neutral-300 bg-white px-4 py-1.5 text-sm font-medium text-neutral-800 transition hover:border-blue-500 dark:border-neutral-700 dark:bg-neutral-800 dark:text-white"
                            >
                                <ArrowUpDown size={18} className="text-blue-600" />
                                Price
                                <ChevronDown size={16} />
                            </button>

                            {/** Desktop Sory by Price Option */}
                            {
                                showSortMenu && 
                                <div className="absolute w-full h-auto top-full left-0 z-10 bg-white p-1 border border-neutral-400 rounded-md">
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

                    <PriceFilter />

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

                <div className="relative flex-1 z-30">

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
                        <div className="absolute z-2 right-0 top-full mt-2 w-52 overflow-hidden rounded-lg border border-neutral-200 bg-white shadow-lg dark:border-neutral-700 dark:bg-neutral-800">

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
            {  
                showSidebar && 
                <MobileFilterSidebar
                    categories={categories}
                    category={category}
                    setShowSidebar={setShowSidebar}
                    setCategory={setCategory}
                    handleApplyFilter={handleApplyFilter}
                    minPrice={minPrice}
                    maxPrice={maxPrice}
                    setMinPrice={setMinPrice}
                    setMaxPrice={setMaxPrice}
                />
            }
        </>
    );
}