"use client";

import { useEffect } from "react";

export default function useOutsideClick(ref, callback) {

    useEffect(() => {

        
        function handleClick(event) {
            
            if (ref.current && !ref.current.contains(event.target)) {
                callback();
            }

            console.log( ref.current.contains(event.target) );

        }

        document.addEventListener("mousedown", handleClick);

        return () => {
            document.removeEventListener("mousedown", handleClick);
        };

    }, [ref, callback]);

}
