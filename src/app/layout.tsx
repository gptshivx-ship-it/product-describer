import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DescribeIt — AI Product Description Generator for E-commerce",
  description: "Generate SEO-optimized product descriptions for Shopify, Amazon, Etsy & more. AI-powered e-commerce copywriting in seconds.",
  keywords: ["product description generator", "AI copywriting", "Shopify description", "Amazon listing", "Etsy SEO", "e-commerce copy"],
  openGraph: { title: "DescribeIt — AI Product Descriptions", description: "SEO-optimized product copy in seconds.", type: "website" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body className="min-h-screen">{children}</body></html>;
}
