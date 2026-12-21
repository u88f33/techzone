import Link from "next/link"
import Hero from "@/components/home/Hero";
import Categories from "@/components/home/Catgories";
import FeaturedProducts from "@/components/home/FeaturedProduct";
import Footer from "@/components/layout/footer/Footer";

export default function Home() {

  return (
    <div>
      <Hero />
      <Categories />
      <FeaturedProducts />
      <Footer />
    </div>
  )
};
