import type { Metadata } from "next";
import { Bebas_Neue, Geist } from "next/font/google";
import { SystemCoreLayer } from "@/components/portfolio/SystemCoreLayer";
import "./globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Bartolomeu Hangalo — Software Engineer & Product Architect",
  description:
    "Software engineer building clear, reliable operational platforms for institutions, training centers, fashion businesses, and universities.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bebasNeue.variable} ${geistSans.variable} dark h-full antialiased`}
    >
      <body>
        <SystemCoreLayer>{children}</SystemCoreLayer>
      </body>
    </html>
  );
}

