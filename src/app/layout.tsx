import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Gajanand Rayon | Premium Yarn for Exquisite Embroidery",
  description: "Supplier and exporter of premium quality embroidery yarns including Sequin, Leechee, and Polyester threads. Experience unmatched tensile strength, brilliant luster, and smooth runability.",
  keywords: [
    "Gajanand Rayon",
    "Gajanand Rayon Surat",
    "embroidery thread manufacturer",
    "embroidery yarn supplier",
    "sequin yarn",
    "leechee thread",
    "polyester embroidery thread",
    "premium texturized yarn",
    "high tenacity thread",
    "textile exporter Surat",
    "best embroidery thread Surat",
    "sequin embroidery supplies",
  ],
  alternates: {
    canonical: "https://gajanand-rayon.onrender.com/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    title: "Gajanand Rayon | Premium Yarn for Exquisite Embroidery",
    description: "Premium yarns (Sequin, Leechee, Polyester) designed for high-speed multi-head embroidery machines. Zero-breakage, high tensile strength, and rich colors.",
    url: "https://gajanand-rayon.onrender.com/",
    siteName: "Gajanand Rayon",
    images: [
      {
        url: "https://gajanand-rayon.onrender.com/logo.png",
        width: 762,
        height: 251,
        alt: "Gajanand Rayon Logo",
      },
    ],
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Gajanand Rayon | Premium Yarn for Exquisite Embroidery",
    description: "Supplier and exporter of premium quality embroidery yarns. Unmatched tensile strength and rich colors.",
    images: ["https://gajanand-rayon.onrender.com/logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} h-full scroll-smooth`}
    >
      <body className="min-h-full bg-brand-cream text-brand-text font-sans flex flex-col">
        {children}
      </body>
    </html>
  );
}
