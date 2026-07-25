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
  keywords: "Gajanand Rayon, embroidery thread, yarn supplier, sequin yarn, leechee thread, polyester embroidery yarn, premium threads, textile, yarn export",
  openGraph: {
    title: "Gajanand Rayon | Premium Yarn for Exquisite Embroidery",
    description: "Premium yarns (Sequin, Leechee, Polyester) designed for high-speed multi-head embroidery machines. Zero-breakage, high tensile strength, and rich colors.",
    type: "website",
    locale: "en_US",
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
        <div className="overflow-x-hidden w-full min-h-screen flex flex-col">
          {children}
        </div>
      </body>
    </html>
  );
}
