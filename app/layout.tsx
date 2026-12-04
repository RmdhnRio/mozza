import type { Metadata } from "next";
import "./globals.css";
import { plein, switzer } from "./fonts";
import { SmoothScrollProvider } from "./components/providers/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "Mozza — Comfortable Place for your Anabul",
  description: "Mozza - Comfortable Place for your Anabul. Pet Food, Grooming, Pet Hotel, Pet Cafe, and Shop.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${plein.variable} ${switzer.variable} antialiased bg-white text-[#171717]`}
      >
        <SmoothScrollProvider>
          {children}
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
