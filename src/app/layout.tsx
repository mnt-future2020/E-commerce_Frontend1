import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "eShop - Your Premium Online Shopping Destination",
    template: "%s | eShop",
  },
  description:
    "Discover premium products at unbeatable prices. From cutting-edge electronics to stylish fashion, shop with confidence at eShop. Free shipping, easy returns, and 24/7 customer support.",
  keywords: [
    "online shopping",
    "electronics",
    "fashion",
    "home decor",
    "premium products",
    "free shipping",
  ],
  authors: [{ name: "eShop Team" }],
  creator: "eShop",
  publisher: "eShop",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://eshop.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "eShop - Your Premium Online Shopping Destination",
    description:
      "Discover premium products at unbeatable prices. Shop electronics, fashion, home decor and more.",
    url: "https://eshop.com",
    siteName: "eShop",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "eShop - Premium Online Shopping",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "eShop - Your Premium Online Shopping Destination",
    description:
      "Discover premium products at unbeatable prices. Shop electronics, fashion, home decor and more.",
    images: ["/og-image.jpg"],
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
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${poppins.variable} font-poppins antialiased`}>
        {children}
      </body>
    </html>
  );
}
