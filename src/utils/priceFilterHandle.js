export function handleApplyFilter( searchParams, minPrice, maxPrice ) {
    const params = new URLSearchParams(searchParams.toString());
    let biggerMaxPrice = "";

    if (minPrice !== "") {
        params.set("minPrice", minPrice);
    } else {
        params.delete("minPrice");
    }

    if (maxPrice !== "") {
        
        let maxPriceVal = Number( maxPrice );
        let minPriceVal = Number( minPrice );

        if ( minPriceVal > maxPriceVal ) {
            biggerMaxPrice = "bigger max price";
            alert( "Maximum price must be smaller than Minimum price" );
            return biggerMaxPrice;
        }

        params.set("maxPrice", maxPrice);

    } else {
        params.delete("maxPrice");
    }

    router.push(`/products?${params.toString()}`);

    {/** GIT Test */}
}