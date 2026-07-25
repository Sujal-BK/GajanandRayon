import Header from "@/components/common/Header";
import Footer from "@/components/common/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Products from "@/components/sections/Products";
import Quality from "@/components/sections/Quality";
import Gallery from "@/components/sections/Gallery";
import Contact from "@/components/sections/Contact";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "Gajanand Rayon",
    "image": "https://gajanand-rayon.onrender.com/logo.png",
    "@id": "https://gajanand-rayon.onrender.com/#localbusiness",
    "url": "https://gajanand-rayon.onrender.com/",
    "telephone": "+919664953184",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Ground Floor, B-57, Patel Nagar, A. K. Road, Near Bhavani Circle",
      "addressLocality": "Surat",
      "postalCode": "395008",
      "addressRegion": "Gujarat",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "21.2117",
      "longitude": "72.8488"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "19:00"
    },
    "sameAs": [
      "https://wa.me/919664953184"
    ]
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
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
