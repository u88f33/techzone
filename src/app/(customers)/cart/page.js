
"use client";

import Link from "next/link";
import { useSelector } from "react-redux";
import { ShoppingBag } from "lucide-react";

import CartItem from "@/components/cart/cartItem";
import CartSummary from "@/components/cart/cartSummary";

import { selectCartItems } from "@/redux/features/cart/cartSelectors";

export default function CartPage() {
  const cartItems = useSelector(selectCartItems);

  return (
    <>

      <main className="container mx-auto min-h-screen px-5 py-10 sm:px-6 lg:px-8">

        <h1 className="mb-4 text-2xl font-bold">
          Shopping Cart
        </h1>

        {cartItems.length === 0 ? (

          <div className="flex min-h-[400px] flex-col items-center justify-center text-center">

            <ShoppingBag
              size={64}
              className="mb-5 text-neutral-400"
            />

            <h2 className="text-2xl font-bold">
              Your cart is empty
            </h2>

            <p className="mt-2 text-neutral-500">
              Looks like you have not added any products yet.
            </p>

            <Link
              href="/products"
              className="mt-6 rounded-lg bg-blue-600 px-6 py-3 text-white hover:bg-blue-700"
            >
              Start Shopping
            </Link>

          </div>

        ) : (

          <div className="grid gap-8 lg:grid-cols-3">

            {/* Cart Products */}
            <div className="lg:col-span-2">

              {cartItems.map((item) => (
                <CartItem
                  key={item.id}
                  item={item}
                />
              ))}

            </div>

            {/* Cart Summary */}
            <div>
              <CartSummary />
            </div>

          </div>

        )}

      </main>
    </>
  );
}
