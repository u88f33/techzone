"use client";

import { getAllProducts, getFeaturedProducts } from '@/lib/api';
import React, { useEffect, useState } from 'react'

function ApiTestPage() {

    const [ productRecords, setProductRecords ] = useState( [] );
    const [ productRecord, setProductRecord ] = useState( {} );

    useEffect( () => {
        async function show() {
            const response = await getAllProducts();
            
            console.log( response );
        }

        show();
    } )
    
    

    return (
        <div>
            <h1 className='text-xl'>Api Test</h1>
        </div>
    )
}

export default ApiTestPage;