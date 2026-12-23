import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Truck, ShieldCheck, Headphones } from "lucide-react";

export default function Hero() {
    return (
        <section className="bg-neutral-50 dark:bg-neutral-800 dark:text-white">

            <div className="container mx-auto grid items-center gap-10 px-4 sm:px-10 py-14 md:grid-cols-2 md:py-16">

                {/* Hero Content */}
                <div className="space-y-6">

                    <span className="inline-block rounded-full bg-blue-100 px-4 py-2 text-sm font-semibold text-blue-700">
                        Discover the Latest Technology
                    </span>

                    <h1 className="text-4xl font-bold leading-tight tracking-tight text-neutral-900 sm:text-5xl lg:text-6xl dark:text-white">
                        Upgrade Your
                        <span className="block text-blue-600">
                            Digital Lifestyle
                        </span>
                    </h1>

                    <p className="max-w-lg text-base leading-7 text-neutral-600 sm:text-lg dark:text-white max-sm:hidden">
                        Explore the latest smartphones, laptops,
                        headphones and accessories. Find the right
                        technology for your everyday needs.
                    </p>

                    {/* Buttons */}
                    <div className="flex flex-wrap space-x-2 sm:gap-4 ">

                        <Link
                            href="/products"
                            className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 max-sm:mb-2"
                        >
                            Shop Now
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            href="/#categories"
                            className="rounded-lg border border-neutral-300 px-6 py-3 font-semibold text-neutral-800 transition hover:bg-neutral-100 dark:text-white"
                        >
                            Explore Categories
                        </Link>

                    </div>

                    {/* Benefits */}
                    <div className="grid grid-cols-3 w-full gap-4 border-t border-neutral-200 pt-6 max-sm:hidden">

                        <div className="space-y-2">
                            <Truck className="text-blue-600" size={23} />
                            <p className="text-xs font-medium text-neutral-600 sm:text-sm dark:text-white">
                                Fast Delivery
                            </p>
                        </div>

                        <div className="space-y-2">
                            <ShieldCheck className="text-blue-600" size={23} />
                            <p className="text-xs font-medium text-neutral-600 sm:text-sm dark:text-white">
                                Secure Shopping
                            </p>
                        </div>

                        <div className="space-y-2">
                            <Headphones className="text-blue-600" size={23} />
                            <p className="text-xs font-medium text-neutral-600 sm:text-sm dark:text-white">
                                Customer Support
                            </p>
                        </div>

                    </div>

                </div>

                {/* Hero Image */}
                <div className="relative flex items-center justify-center max-md:hidden">

                    <div className="absolute h-72 w-72 rounded-full bg-blue-100 blur-3xl sm:h-96 sm:w-96" />

                    <div className="relative w-full">
                        <Image
                            src="/media/images/techzone_headphone.png"
                            alt="Modern electronics including laptop and gadgets"
                            width={1000}
                            height={800}
                            className="h-auto w-full rounded-2xl object-cover"
                        />
                    </div>

                </div>

            </div>

        </section>
    );
}
