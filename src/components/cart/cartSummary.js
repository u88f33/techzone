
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
    <div className="fixed inset-x-0 bottom-0 bg-white border border-neutral-200 p-3 dark:border-neutral-800">

      <h2 className="text-xl font-bold mb-4">
        Order Summary
      </h2>

        <div className="grid grid-cols-3 gap-2">
            <div className="flex flex-col gap-2 col-span-2">
                <div className="inline-flex bg-secondary text-white p-3 rounded-lg">
                    <span className="text-white">
                    Total Items:
                    </span>

                    <span className="text-md">{totalQuantity}</span>
                </div>

                <div className="font-bold bg-secondary text-white p-3 rounded-lg">
                    <span className="font-medium">
                    Subtotal:
                    </span>

                    <span className="font-semibold text-md">
                    Rs. {subtotal.toFixed(2)}
                    </span>
                </div>
            </div>

            <div className="inline-flex item-center justify-center text-center flex-col bg-secondary text-white p-3 rounded-lg">
                <span className="font-bold">
                Total
                </span>

                <span className="text-xl font-bold">
                Rs.{subtotal.toFixed(2)}
                </span>
            </div>
        </div>

        <div className="flex justify-between items-center">
            <Link
                href="/checkout"
                className="mt-6 block rounded-lg bg-primary px-4 py-2 text-center font-medium text-white transition hover:bg-primary"
            >
                Proceed to Checkout
            </Link>

            <Link
                href="/products"
                className="mt-6 block rounded-lg bg-secondary px-4 py-2 text-center font-medium text-white transition hover:bg-primary"
            >
                Continue Shopping
            </Link>
        </div>

    </div>
  );
}
