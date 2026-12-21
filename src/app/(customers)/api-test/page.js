"use client";

import { getAllProducts, getProductById, getProductsByCategory, searchProducts } from '@/lib/api';
import React, { useEffect, useState } from 'react'

function ApiTestPage() {

    const [ productRecords, setProductRecords ] = useState( [] );
    const [ productRecord, setProductRecord ] = useState( {} );

    useEffect( () => {
        async function data() {
            try {
                const product = await searchProducts( "iphone" );
                setProductRecords( product );
            } catch ( err ) {
                console.log( `Error in API test: ${ err }` );
            }

        }
        
        data();
    }, [] )
    
    
    console.log( productRecords );

    return (
        <div>
            <h1 className='text-xl'>Api Test</h1>
        </div>
    )
}

export default ApiTestPage