
"use client";

import Link from "next/link";
import { useSelector } from "react-redux";

import {
  selectCartTotalQuantity,
  selectCartSubtotal,
} from "@/redux/features/cart/cartSelectors";

export default function CartSummary() {
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const subtotal = useSelector(selectCartSubtotal);

  return (
    <div className="border bg-white rounded-lg border-neutral-200 p-5 dark:border-neutral-800 max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0">

        <h2 className="text-xl font-bold max-md:border-b max-md:border-b-neutral-500 mb-2 py-2">
        Order Summary
        </h2>

        <div className="max-md:grid max-md:grid-cols-12 max-md:gap-4">
            <div className="max-md:col-span-4">
                <div className="mt-5 flex justify-between text-sm max-md:hidden">
                    <span className="text-neutral-500">
                    Total Items
                    </span>

                    <span>{totalQuantity}</span>
                </div>

                <div className="mt-4 flex justify-between max-md:hidden max-md:mt-2">
                    <span className="font-medium">
                    Subtotal
                    </span>

                    <span className="font-semibold">
                    ${subtotal.toFixed(2)}
                    </span>
                </div>

                <div className="mt-4 flex justify-between pt-4 dark:border-neutral-800 max-md:pt-2 max-md:mt-0 max-md:inline-flex max-md:flex-col">
                    <span className="font-bold">
                    <i className="text-primary">Total</i>
                    </span>

                    <span className="text-xl font-bold">
                    ${subtotal.toFixed(2)}
                    </span>
                </div>
            </div>

            <div className="max-md:col-span-8">
                <Link
                    href="/checkout"
                    className="mt-6 block rounded-lg bg-primary px-4 py-3 text-center font-medium text-white transition hover:bg-orange-700 max-md:mt-3"
                >
                    Proceed to Checkout
                </Link>

                <Link
                    href="/products"
                    className="mt-3 block text-center text-sm text-neutral-500 hover:text-orange-700 max-md:hidden"
                >
                    Continue Shopping
                </Link>
            </div>
        </div>

    </div>
  );
}
