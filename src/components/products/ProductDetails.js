"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useDispatch } from "react-redux";
import { addToCart } from "@/redux/features/cart/cartSlice"

import {
  Star,
  ShoppingCart,
  Heart,
  ArrowLeft,
  CheckCircle,
  Truck,
  ShieldCheck,
  Minus,
  Plus,
} from "lucide-react";
import QuantityControl from "./QuantityControl";

export default function ProductDetails({ product }) {
  const images = product.images?.length
    ? product.images
    : [product.thumbnail];

  const dispatch = useDispatch();

  const [selectedImage, setSelectedImage] = useState(
    images[0]
  );

  const [quantity, setQuantity] = useState(1);

  const discount = Math.round(product.discountPercentage);

  const oldPrice = Math.round(
    product.price / (1 - product.discountPercentage / 100)
  );

  function decreaseQuantity() {
    setQuantity((previous) => Math.max(1, previous - 1));
  }

  function increaseQuantity() {
    setQuantity((previous) =>
      Math.min(product.stock, previous + 1)
    );
  }

  const handleAddToCart = () => {
    dispatch( addToCart({
      ...product,
      quantity
    }) )
  }

  return (
    <section className="min-h-screen bg-white py-10 dark:bg-neutral-950">

      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        {/* Back Link */}
        <Link
          href="/products"
          className="mb-8 inline-flex items-center gap-2 text-sm
          font-medium text-neutral-500 transition hover:text-blue-600
          dark:text-neutral-400"
        >
          <ArrowLeft size={17} />
          Back to Products
        </Link>

        {/* Product Details */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

          {/* Product Images */}
          <div>

            {/* Main Image */}
            <div className="relative aspect-square overflow-hidden
              rounded-2xl bg-neutral-50 p-6 dark:bg-neutral-900">

              {discount > 0 && (
                <span className="absolute left-5 top-5 z-10
                  rounded-md bg-red-500 px-3 py-1 text-sm
                  font-semibold text-white">
                  -{discount}% OFF
                </span>
              )}

              <Image
                src={selectedImage}
                alt={product.title}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-contain p-6"
              />

            </div>

            {/* Thumbnail Gallery */}
            <div className="mt-4 flex gap-3 overflow-x-auto pb-2">

              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setSelectedImage(image)}
                  aria-label={`View product image ${index + 1}`}
                  className={`relative size-20 shrink-0 overflow-hidden
                    rounded-lg border-2 bg-neutral-50 p-2 cursor-pointer
                    dark:bg-neutral-900 ${
                      selectedImage === image
                        ? "border-primary"
                        : "border-neutral-200 dark:border-neutral-700"
                    }`}
                >
                  <Image
                    src={image}
                    alt={`${product.title} image ${index + 1}`}
                    fill
                    sizes="80px"
                    className="object-contain p-1"
                  />
                </button>
              ))}

            </div>
          </div>

          {/* Product Information */}
          <div>

            {/* Category */}
            <p className="text-sm font-semibold uppercase
              tracking-wider text-primary">
              {product.category}
            </p>

            {/* Product Name */}
            <h1 className="mt-3 text-3xl font-bold text-neutral-900
              dark:text-white sm:text-4xl">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="mt-4 flex flex-wrap items-center gap-2">

              <div className="flex items-center gap-1 text-yellow-500">
                <Star size={17} fill="currentColor" />
                <span className="font-semibold">
                  {product.rating}
                </span>
              </div>

              <span className="text-sm text-neutral-500 dark:text-neutral-400">
                Customer rating
              </span>

              <span className="text-neutral-300">|</span>

              <span className="text-sm text-neutral-500 dark:text-neutral-400">
                {product.stock > 0 ? <span className="text-primary">In Stock</span> : <span className="text-red-600">Out of Stock</span>}
              </span>

            </div>

            {/* Price */}
            <div className="mt-6 flex items-center gap-3">

              <span className="text-3xl font-bold text-primary">
                ${product.price}
              </span>

              <span className="text-lg text-neutral-400 line-through">
                ${oldPrice}
              </span>

              <span className="rounded-md bg-red-50 px-2 py-1
                text-xs font-semibold text-red-600 dark:bg-red-950/40">
                Save {discount}%
              </span>

            </div>

            {/* Description */}
            <div className="mt-7">
              <h2 className="font-semibold text-neutral-900 dark:text-white">
                Product Description
              </h2>

              <p className="mt-3 text-sm leading-7 text-neutral-600
                dark:text-neutral-400">
                {product.description}
              </p>
            </div>

            {/* Brand and SKU */}
            <div className="mt-6 space-y-2 border-y border-neutral-200
              py-5 text-sm dark:border-neutral-800">

              <p className="text-neutral-600 dark:text-neutral-400">
                Brand:{" "}
                <span className="font-medium text-neutral-900 dark:text-white">
                  {product.brand || "Not specified"}
                </span>
              </p>

              <p className="text-neutral-600 dark:text-neutral-400">
                Category:{" "}
                <span className="font-medium text-neutral-900 dark:text-white">
                  {product.category}
                </span>
              </p>

              <p className="text-neutral-600 dark:text-neutral-400">
                SKU:{" "}
                <span className="font-medium text-neutral-900 dark:text-white">
                  {product.sku || "Not available"}
                </span>
              </p>

            </div>

            
            {/* Quantity */}
            <div className="mt-6 max-lg:hidden">

              <p className="mb-3 text-sm font-semibold
                text-neutral-900 dark:text-white">
                Quantity
              </p>

              {/** 
               * Quantity Control Buttons for screens Which are bigger than 1024 px. 
              */}
              <QuantityControl 
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                quantity={quantity}
                stock={product.stock}
                QtyCtrlBtnContainer={`inline-flex items-center justify-between border 
                  border-neutral-400 overflow-hidden rounded-lg dark:border-neutral-700
                  w-35`}
              />

              <span className="text-xs text-neutral-500 block dark:text-neutral-400">
                  {product.stock} available
              </span>
              

            </div>

            <div className="max-lg:p-2 max-lg:inset-x-0 max-lg:fixed max-lg:bottom-0 max-lg:bg-white max-lg:backdrop-blur-xs max-lg:m-4 max-lg:border
            max-lg:border-neutral-300 max-lg:rounded-lg">
              {/* Action Buttons */}
              <div className="mt-7 flex flex-row gap-3 max-lg:mt-0 max-lg:gap-1">

              <button
                type="button"
                aria-label="Add to wishlist"
                className="flex items-center justify-center gap-2
                  rounded-lg border border-neutral-900 px-6 py-2
                  text-sm font-semibold text-neutral-700 transition
                  hover:border-red-300 hover:text-red-500
                  dark:border-neutral-700 dark:text-neutral-300 max-lg:px-2
                  max-lg:rounded-lg max-lg:border max-lg:border-red-500 max-lg:text-red-500 max-lg:w-15"
              >
                <Heart size={19} />
                <span className="max-lg:hidden">Wishlist</span>
              </button>

              <button
                type="button"
                disabled={product.stock <= 0}
                className="flex flex-1 items-center justify-center
                  gap-2 rounded-lg bg-primary px-6 py-3
                  text-sm font-semibold text-white transition
                  hover:bg-orange-700 disabled:cursor-not-allowed
                  disabled:opacity-50 max-sm:px-3 max-lg:py-2 max-lg:rounded-lg"
                onClick={ handleAddToCart }
              >
                <ShoppingCart size={19} />
                Add to Cart
              </button>

              {/** 
               * Quantity Control Buttons for screens Which are smaller than or
               * equal to 1024 px. 
              */}
              <QuantityControl 
                increaseQuantity={increaseQuantity}
                decreaseQuantity={decreaseQuantity}
                quantity={quantity}
                stock={product.stock}
                QtyCtrlBtnContainer={`bg-secondary text-white lg:hidden 
                  flex items-center justify-center rounded-lg`}
              />


              </div>
            </div>

            {/* Benefits */}
            <div className="mt-8 grid grid-cols-2 gap-4">

              <div className="flex items-center gap-3 rounded-lg
                bg-neutral-50 p-3 dark:bg-neutral-900">
                <Truck size={21} className="shrink-0 text-blue-600" />
                <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Fast Delivery
                </span>
              </div>

              <div className="flex items-center gap-3 rounded-lg
                bg-neutral-50 p-3 dark:bg-neutral-900">
                <ShieldCheck size={21} className="shrink-0 text-blue-600" />
                <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Secure Shopping
                </span>
              </div>

              <div className="col-span-2 flex items-center gap-3
                rounded-lg bg-neutral-50 p-3 dark:bg-neutral-900">
                <CheckCircle size={21} className="shrink-0 text-green-600" />
                <span className="text-xs font-medium text-neutral-700 dark:text-neutral-300">
                  Quality Products
                </span>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
