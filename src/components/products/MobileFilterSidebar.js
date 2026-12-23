"use client";

import { ChevronDown, X } from 'lucide-react'
import React from 'react'

function MobileFilterSidebar({
    ...props
}) {

    let {
        categories,
        category,
        setShowSidebar,
        setCategory,
        handleApplyFilter,
        minPrice,
        maxPrice,
        setMinPrice,
        setMaxPrice
    } = props;

    return (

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

                    <div>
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
                                <option value={''}>All Products</option>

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

                    { /** Select Price */ }
                    <div className='mt-4'>
                        <label
                            className="mb-2 block text-sm font-medium text-neutral-700 dark:text-neutral-300"
                        >
                            Select Price
                        </label>

                        <div className='flex gap-2'>
                            <input
                                type="number"
                                min="0"
                                placeholder="Min price"
                                value={minPrice}
                                onChange={(e) => ( Number(e.target.value) > -1 )? setMinPrice(e.target.value) : setMinPrice("")}
                                className="w-full rounded-lg border text-sm border-neutral-300 bg-transparent px-3 py-1.5 outline-none focus:border-blue-500 dark:border-neutral-700"
                            />

                            <input
                                type="number"
                                min="0"
                                placeholder="Max price"
                                value={maxPrice}
                                onChange={(e) => ( Number(e.target.value) > -1 )? setMaxPrice(e.target.value) : setMaxPrice("")}
                                className="w-full text-sm rounded-lg border border-neutral-300 bg-transparent px-3 py-1.5 outline-none focus:border-blue-500 dark:border-neutral-700"
                            />
                        </div>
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
  )
}

export default MobileFilterSidebar