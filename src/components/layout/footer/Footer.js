"use client";

import Link from "next/link";
import { 
    FaFacebookF,
    FaInstagram,
    FaPhoneAlt,
} from "react-icons/fa";
import { BsTwitterX } from "react-icons/bs";
import { IoMailSharp } from "react-icons/io5";
import { FiMapPin } from "react-icons/fi";
import { useEffect, useState } from "react";
import Image from "next/image";


const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/products" },
  { name: "Contact Us", href: "/contact" },
];

const supportLinks = [
  { name: "FAQs", href: "/faq" },
  { name: "Shipping Policy", href: "/shipping" },
  { name: "Returns & Refunds", href: "/returns" },
  { name: "Privacy Policy", href: "/privacy" },
];

export default function Footer() {

    const [ year, setFullYear ] = useState(null);

    useEffect( () => {
        setFullYear( new Date().getFullYear() );
    }, [ year ] )

  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">

      <div className="container mx-auto py-12 px-6">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="text-2xl font-bold text-neutral-900 dark:text-white">
              <Image 
                  src={`/media/images/logo/logo-bg-null.png`}
                  alt="Pazarmart Logo"
                  width={200}
                  height={50}
                  className="object-contain"
                  quality={95}
              />
            </Link>

            <p className="mt-4 max-w-xs text-sm leading-6 text-neutral-600 dark:text-neutral-400">
              Your trusted destination for the latest smartphones,
              laptops, accessories, and everyday technology.
            </p>

            {/* Social Links */}
            <div className="mt-5 flex items-center gap-3">
              <a href="#Facebook" aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-600 shadow-sm transition hover:bg-blue-600 hover:text-white dark:bg-neutral-800 dark:text-neutral-300">
                <FaFacebookF />
              </a>

              <a href="#Instagram" aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-600 shadow-sm transition hover:bg-blue-600 hover:text-white dark:bg-neutral-800 dark:text-neutral-300">
                <FaInstagram />
              </a>

              <a href="#Twitter" aria-label="Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-neutral-600 shadow-sm transition hover:bg-blue-600 hover:text-white dark:bg-neutral-800 dark:text-neutral-300">
                <BsTwitterX />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white">
              Quick Links
            </h3>

            <ul className="mt-4 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}
                    className="text-sm text-neutral-600 transition hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-500">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white">
              Customer Support
            </h3>

            <ul className="mt-4 space-y-3">
              {supportLinks.map((link) => (
                <li key={link.name}>
                  <Link href={link.href}
                    className="text-sm text-neutral-600 transition hover:text-blue-600 dark:text-neutral-400 dark:hover:text-blue-500">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-neutral-900 dark:text-white">
              Contact Us
            </h3>

            <ul className="mt-4 space-y-4">

              <li className="flex items-start gap-3">
                <IoMailSharp className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  support@techzone.com
                </span>
              </li>

              <li className="flex items-start gap-3">
                <FaPhoneAlt className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  +92 300 1234567
                </span>
              </li>

              <li className="flex items-start gap-3">
                <FiMapPin size={18} className="mt-0.5 shrink-0 text-primary" />
                <span className="text-sm text-neutral-600 dark:text-neutral-400">
                  Pakistan
                </span>
              </li>

            </ul>
          </div>

        </div>

        {/* Bottom Footer */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-neutral-200 pt-6 text-center dark:border-neutral-800 sm:flex-row">

          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            © {year} PazarGhar. All rights reserved.
          </p>

          <p className="text-xs text-neutral-500 dark:text-neutral-400">
            Developed by <a href="https://www.linkedin.com/in/muhammad-umar-farooq-71a364194/" target="_blank" className="text-blue-600 underline">Muhammad Umar Farooq</a>
          </p>

        </div>

      </div>
    </footer>
  );
}
