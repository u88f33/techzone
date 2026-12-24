import { Search, X } from 'lucide-react';
import React, { useRef, useState, useEffect } from 'react';
import useOutsideClick from '@/utils/closeSearchList';
import { searchProducts } from '@/lib/api';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

function InputSearchProducts({
    formContainerClasses,
    inputClasses,
    searchListClasses
}) {

    const [ isSearchListOpen, setIsSearchListOpen ] = useState( false );
    const [searchedProducts, setSearchedProducts] = useState( [] );
    const [search, setSearch] = useState("");
    const searchRef = useRef(null);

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

    useOutsideClick( searchRef, () => {
        setIsSearchListOpen( false )
    } ) 

    function handleSearch() {
        return true;
    }

    return (
        <div className="flex flex-col relative" ref={searchRef}>
            {/* Search Products */}
            <div>
                <form
                    onSubmit={handleSearch}
                    className={`${ formContainerClasses }`}
                >
                    <Search size={18} className="text-neutral-400" />

                    <input
                        type="search"
                        placeholder="Search electronics..."
                        value={search}
                        onChange={(e) => {
                            setSearch(e.target.value);
                        }}
                        onFocus={ () => setIsSearchListOpen(true) }
                        className={`${inputClasses}`}
                    />

                </form>
            </div>
            {
                isSearchListOpen && searchedProducts &&
                (<div className={`${searchListClasses}`}>
                    {
                        ( searchedProducts.length > 0 )? searchedProducts.map( product => {
                            return (
                                <Link href={`/products/${product.id}`} key={product.id} onClick={ () => {
                                    setSearch("");
                                    setSearchedProducts([]);
                                } }>
                                    <div className="flex gap-2 items-center p-4">
                                        <div className="border border-neutral-300 min-w-20 rounded-md flex items-center justify-center gap-4">
                                            <Image
                                                src={product.thumbnail}
                                                alt={product.title}
                                                width={50}
                                                height={50}
                                            />
                                        </div>
                                        <div>
                                            <h1 className="text-sm text-neutral-800 font-medium">{product.title}</h1>
                                            <p className="text-xs text-neutral-500 line-clamp-1">{product.description}</p>
                                            <h2 className="text-xs text-blue-600 font-bold">{product.price}</h2>
                                        </div>
                                    </div>
                                </Link>
                            )
                        } ) : 
                        ( <div className="w-80 overflow-y-auto bg-neutral-50 max-h-120 rounded-lg absolute top-full left-0 mt-1 max-sm:hidden">
                            <p className="text-red-500">
                                <X /><span>Unable to Fetch data</span>
                            </p>
                        </div> )
                    }
                </div>)
            }
        </div>
    )
}

export default InputSearchProducts