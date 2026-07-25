import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Products from "@/components/sections/Products";
import Quality from "@/components/sections/Quality";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <div className="overflow-x-hidden w-full flex flex-col flex-grow">
        <main className="flex-grow">
          <Hero />
          <About />
          <Products />
          <Quality />
          <Gallery />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
