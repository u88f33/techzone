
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
    <div className="space-y-4">
      <h3 className="font-semibold">Filter by Price</h3>

      <div className="flex gap-3">
        <input
          type="number"
          min="0"
          placeholder="Min price"
          value={minPrice}
          onChange={(e) => ( Number(e.target.value) > -1 )? setMinPrice(e.target.value) : setMinPrice("")}
          className="w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 outline-none focus:border-blue-500 dark:border-neutral-700"
        />

        <input
          type="number"
          min="0"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => ( Number(e.target.value) > -1 )? setMaxPrice(e.target.value) : setMaxPrice("")}
          className="w-full rounded-lg border border-neutral-300 bg-transparent px-3 py-2 outline-none focus:border-blue-500 dark:border-neutral-700"
        />
      </div>

      <div className="flex gap-2">
        <button
          onClick={handleApplyFilter}
          className="flex-1 rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Apply
        </button>

        <button
          onClick={handleReset}
          className="rounded-lg border border-neutral-300 px-4 py-2 dark:border-neutral-700"
        >
          Reset
        </button>
      </div>
    </div>
  );
}
