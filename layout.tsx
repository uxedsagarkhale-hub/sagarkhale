import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import Navbar from "@/components/layout/Navbar";
import CustomCursor from "@/components/ui/CustomCursor";
import Preloader from "@/components/ui/Preloader";
import { PreloaderProvider } from "@/components/providers/PreloaderContext";
import AppWrapper from "@/components/providers/AppWrapper";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sage — Principal UX Designer",
  description:
    "Portfolio of Sage, a Principal UX Designer specializing in UX strategy, interaction design, prototyping, and design systems. From research to prototype, building products that connect and convert.",
  keywords: [
    "UX Designer",
    "Product Design",
    "Design Systems",
    "Interaction Design",
    "UX Portfolio",
  ],
  openGraph: {
    title: "Sage — Principal UX Designer",
    description:
      "From research to prototype, I build products that connect and convert.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} antialiased overflow-x-clip w-full`}>
      <body className="min-h-screen bg-bg text-text font-sans overflow-x-clip w-full">
        <PreloaderProvider>
          <Preloader />
          <AppWrapper>
            <SmoothScrollProvider>
              <CustomCursor />
              <Navbar />
              <main>{children}</main>
            </SmoothScrollProvider>
          </AppWrapper>
        </PreloaderProvider>
      </body>
    </html>
  );
}
