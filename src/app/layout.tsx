import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RK TECHNOCRAFT — Innovating Products • Building Projects",
  description:
    "We design, develop and engineer proprietary digital products and purposeful software projects. Home of CampusGrow and RK Technocraft engineering labs.",
  keywords: [
    "RK Technocraft",
    "CampusGrow",
    "Digital Products",
    "Engineering Projects",
    "EdTech",
    "Full-Stack Engineering",
    "Applied AI",
  ],
  authors: [{ name: "Rahim Khan", url: "https://rktechnocraft.com" }],
  openGraph: {
    title: "RK TECHNOCRAFT — Innovating Products • Building Projects",
    description:
      "Ideas Deserve More Than Just Ideas. They Deserve Engineering. Explore RK Technocraft's digital products and flagship projects.",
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
