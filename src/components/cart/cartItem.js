
"use client";

import Image from "next/image";
import { useDispatch } from "react-redux";
import { Minus, Plus, Trash2 } from "lucide-react";

import {
  updateQuantity,
  removeFromCart,
} from "@/redux/features/cart/cartSlice";

export default function CartItem({ item }) {
  const dispatch = useDispatch();

  function decreaseQuantity() {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity - 1,
      })
    );
  }

  function increaseQuantity() {
    dispatch(
      updateQuantity({
        id: item.id,
        quantity: item.quantity + 1,
      })
    );
  }

  function handleRemove() {
    dispatch(removeFromCart(item.id));
  }

  return (
    <div className="flex gap-4 border-b border-neutral-200 py-5 dark:border-neutral-800 sm:flex-row sm:items-center">

      {/* Product Image */}
      <div className="relative size-16 self-center shrink-0 rounded-lg bg-neutral-100 p-2 dark:bg-neutral-800 md:size-29">
        <Image
          src={item.thumbnail}
          alt={item.title}
          fill
          sizes="96px"
          className="object-contain"
        />
      </div>

    {/* Product Information */}
    <div className="w-full">
        <h3 className="font-semibold mb-2">
            {item.title}
        </h3>

        <div className="flex justify-between">
            {/* Item Subtotal */}
            <div className="flex flex-col font-semibold sm:w-70">
                <span><i className="text-primary">Subtotal:</i> Rs. {(item.price * item.quantity).toFixed(2)}</span>
                <span><i className="text-primary">Qty: </i>{ item.quantity }</span>
            </div>

            <p className="mt-1 text-sm text-neutral-500">
                Rs. {item.price.toFixed(2)}
            </p>
        </div>

        <div className="flex justify-between mt-6">
            <div className="flex items-center gap-3">
                <button
                onClick={decreaseQuantity}
                disabled={item.quantity <= 1}
                className="rounded-lg border border-neutral-300 p-2 disabled:opacity-40 dark:border-neutral-700"
                >
                <Minus size={16} />
                </button>

                <span className="min-w-6 text-center font-medium">
                {item.quantity}
                </span>

                <button
                onClick={increaseQuantity}
                disabled={item.quantity >= item.stock}
                className="rounded-lg border border-neutral-300 p-2 disabled:opacity-40 dark:border-neutral-700"
                >
                <Plus size={16} />
                </button>
            </div>

            <div className="">
                <button
                    onClick={handleRemove}
                    className="inline-flex items-center gap-2 cursor-pointer text-sm p-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                >
                    <Trash2 size={18} />
                    Remove
                </button>
            </div>
        </div>
    </div>

    </div>
  );
}
