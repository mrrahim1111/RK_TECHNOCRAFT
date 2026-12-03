import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RK TECHNOCRAFT — Innovating Products • Building Projects",
  description:
    "RK TECHNOCRAFT is a product-based technology company designing, developing, and engineering proprietary digital products. Home of CampusGrow.",
  keywords: [
    "RK Technocraft",
    "CampusGrow",
    "Product-Based Company",
    "Digital Products",
    "EdTech",
    "Software Engineering",
  ],
  authors: [{ name: "Rahim Khan", url: "https://rktechnocraft.com" }],
  openGraph: {
    title: "RK TECHNOCRAFT — Innovating Products • Building Projects",
    description:
      "Ideas Deserve More Than Just Ideas. They Deserve Engineering. Discover CampusGrow and digital products by RK TECHNOCRAFT.",
    type: "website",
    locale: "en_US",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="light scroll-smooth">
      <body className="min-h-screen bg-[#F7F9F8] text-[#102D29] antialiased selection:bg-[#43D6B0]/30 selection:text-[#087E79] font-sans">
        {children}
      </body>
    </html>
  );
}
