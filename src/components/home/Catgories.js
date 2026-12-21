
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";

import { ArrowRight, ChevronLeft, ChevronRight  } from "lucide-react";

const categories = [
    {
        id: 1,
        name: "Smartphones",
        description: "Latest mobile phones",
        href: "/products?category=smartphones",
        image: "/media/images/categories/smartphones.jpg",
    },
    {
        id: 2,
        name: "Laptops",
        description: "Powerful laptops",
        href: "/products?category=laptops",
        image: "/media/images/categories/laptop.jpg",
    },
    {
        id: 3,
        name: "Tablets",
        description: "Explore new tablets",
        href: "/products?category=tablets",
        image: "/media/images/categories/tablets.jpg",
    },
    {
        id: 4,
        name: "Smartwatches",
        description: "Wearable technology",
        href: "/products?category=smartwatches",
        image: "/media/images/categories/smartwatches.jpg",
    },
    {
        id: 5,
        name: "Accessories",
        description: "Essential tech accessories",
        href: "/products?category=mobile-accessories",
        image: "/media/images/categories/smartphones.jpg",
    },
    {
        id: 6,
        name: "CPU",
        description: "Essential tech accessories",
        href: "/products?category=mobile-accessories",
        image: "/media/images/categories/smartphones.jpg",
    },
    {
        id: 7,
        name: "Motherboards",
        description: "Essential tech accessories",
        href: "/products?category=mobile-accessories",
        image: "/media/images/categories/smartphones.jpg",
    },
];

export default function Categories() {

    const sliderRef = useRef(null);

    const [canScroll, setCanScroll] = useState(false);
    const [canScrollLeft, setCanScrollLeft] = useState(false);
    const [canScrollRight, setCanScrollRight] = useState(false);

    // Check whether slider has overflow
    const updateScrollButtons = () => {

        const slider = sliderRef.current;

        if (!slider) return;

        const hasOverflow =
            slider.scrollWidth > slider.clientWidth + 1;

        setCanScroll(hasOverflow);

        setCanScrollLeft(slider.scrollLeft > 1);

        setCanScrollRight(
            slider.scrollLeft + slider.clientWidth <
            slider.scrollWidth - 1
        );
    };

    // Scroll categories left or right
    const scrollSlider = (direction) => {

        const slider = sliderRef.current;

        if (!slider) return;

        slider.scrollBy({
            left: direction === "left"
                ? -slider.clientWidth * 0.8
                : slider.clientWidth * 0.8,

            behavior: "smooth",
        });
    };

    useEffect(() => {

        const slider = sliderRef.current;

        if (!slider) return;

        updateScrollButtons();

        // Update buttons when screen size changes
        const resizeObserver = new ResizeObserver(
            updateScrollButtons
        );

        resizeObserver.observe(slider);

        // Update buttons when categories are scrolled
        slider.addEventListener(
            "scroll",
            updateScrollButtons
        );

        return () => {
            resizeObserver.disconnect();

            slider.removeEventListener(
                "scroll",
                updateScrollButtons
            );
        };

    }, []);

    return (
        <section
            id="categories"
            className="py-10 bg-neutral-50 dark:bg-neutral-800 dark:text-white"
        >

            <div className="mx-auto container px-6">

                {/* Section Heading */}
                <div className="mb-4 flex items-center justify-between">

                    <div className="space-y-2">

                        <h1 className="text-2xl sm:text-4xl font-bold text-neutral-800 dark:text-white">
                            Categories
                        </h1>

                    </div>

                    {/* Slider Arrows */}
                    {canScroll && (
                        <div className="flex gap-2">

                            <button
                                type="button"
                                onClick={() => scrollSlider("left")}
                                disabled={!canScrollLeft}
                                aria-label="Scroll categories left"
                                className="flex h-10 w-10 items-center justify-center 
                                rounded-full border border-neutral-800 text-neutral-800 
                                transition cursor-pointer hover:border-blue-600 hover:bg-blue-600 hover:text-white
                                dark:border-neutral-50 dark:text-neutral-50 
                                disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <ChevronLeft size={20} />
                            </button>

                            <button
                                type="button"
                                onClick={() => scrollSlider("right")}
                                disabled={!canScrollRight}
                                aria-label="Scroll categories right"
                                className="flex h-10 w-10 items-center justify-center 
                                rounded-full border border-neutral-800 text-neutral-800 
                                cursor-pointer transition hover:border-blue-600 hover:bg-blue-600 
                                dark:border-neutral-50 dark:text-neutral-50 
                                hover:text-white disabled:cursor-not-allowed disabled:opacity-30"
                            >
                                <ChevronRight size={20} />
                            </button>

                        </div>
                    )}

                </div>

                {/* Categories Slider */}
                <div
                    ref={sliderRef}
                    className="flex gap-4 overflow-x-auto scroll-smooth pb-3 snap-x snap-mandatory scroll-bar-none [&::-webkit-scrollbar]:hidden"
                >

                    {categories.map((category) => {

                        return (
                            <Link
                                href={category.href}
                                key={category.id}
                                className="group relative flex min-w-[calc((100%-1rem)/2)] 
                                snap-start flex-col justify-end overflow-hidden rounded-xl
                                border border-neutral-600 bg-neutral-800 min-h-60 p-3
                                sm:p-5 transition duration-300 hover:border-blue-300
                                sm:min-w-[calc((100%-2rem)/3)] lg:min-w-[calc((100%-4rem)/5)]"
                            >
                                {/* Background Image */}
                                <div
                                    className="absolute inset-0 bg-cover bg-center transition-transform 
                                    duration-500 group-hover:scale-110"
                                    style={{
                                        backgroundImage: `url(${category.image})`,
                                    }}
                                />

                                {/* Dark Overlay */}
                                <div className="absolute inset-0 bg-linear-to-t 
                                    from-black via-black/70 to-transparent"
                                />

                                {/* Category Information */}
                                <div className="relative z-10 flex items-end justify-between gap-2">

                                    {/* Bottom Left Text */}
                                    <div>
                                        <h3 className="font-semibold text-white text-base">
                                            {category.name}
                                        </h3>

                                        <p className="mt-1 text-xs text-neutral-200">
                                            {category.description}
                                        </p>
                                    </div>

                                    {/* Bottom Right Arrow */}
                                    <div className="flex size-9 shrink-0 items-center justify-center 
                                        rounded-full bg-white/20 text-white backdrop-blur-sm 
                                        transition-all duration-300 group-hover:translate-x-1 
                                        group-hover:bg-blue-600 max-sm:size-6"
                                    >
                                        <ArrowRight size={18} />
                                    </div>

                                </div>
                            </Link>
                        );

                    })}

                </div>

            </div>

        </section>
    );
}
