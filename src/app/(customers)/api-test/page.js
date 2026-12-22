"use client";

import { getAllProducts, getFeaturedProducts } from '@/lib/api';
import React, { useEffect, useState } from 'react'

function ApiTestPage() {

    const [ productRecords, setProductRecords ] = useState( [] );
    const [ productRecord, setProductRecord ] = useState( {} );

    useEffect( () => {
        async function show() {
            const response = await fetch('https://dummyjson.com/products/categories')
            const result = await response.json();
            return result;
        }
        console.log( show() );
    }, [] )
    
    

    return (
        <div>
            <h1 className='text-xl'>Api Test</h1>
        </div>
    )
}

export default ApiTestPage;