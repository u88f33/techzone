
"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

export default function PriceFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [minPrice, setMinPrice] = useState(
    searchParams.get("minPrice") || ""
  );

  const [maxPrice, setMaxPrice] = useState(
    searchParams.get("maxPrice") || ""
  );

  function handleApplyFilter() {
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

  function handleReset() {
    setMinPrice("");
    setMaxPrice("");

    const params = new URLSearchParams(searchParams.toString());

    params.delete("minPrice");
    params.delete("maxPrice");

    router.push(`/products?${params.toString()}`);
  }

  return (
    <div className="space-x-2 col-span-2">
      <h3 className="text-sm font-medium text-neutral-700 mb-3">Filter by Price</h3>

      <div className="flex items-start gap-3">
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

        <div className="flex items-start gap-3">
            <button
            onClick={handleApplyFilter}
            className="flex-1 rounded-lg text-sm bg-blue-600 px-4 py-1.5 text-white hover:bg-blue-700"
            >
            Apply
            </button>

            <button
            onClick={handleReset}
            className="rounded-lg border text-sm border-neutral-300 px-4 py-1.5 dark:border-neutral-700"
            >
            Reset
            </button>
        </div>
      </div>

    </div>
  );
}
