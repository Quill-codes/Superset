import type { Metadata } from "next";
import { Oswald } from "next/font/google";
import "./globals.css";

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SUPERSET",
  description: "Track your fitness progress and get AI-powered insights.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={oswald.variable}>
      <body className="antialiased text-white bg-black min-h-screen selection:bg-lambo-gold selection:text-black">
        {children}
      </body>
    </html>
  );
}
