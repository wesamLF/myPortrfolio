import type { Metadata } from "next";
import {  Instrument_Sans } from "next/font/google";
import "./globals.css";

const instrumentSans = Instrument_Sans({ subsets: ["latin"], weight: ["400","500","600","700"] });


export const metadata: Metadata = {
  title: "Wesam Lafi",
  description: "Wesam Lafi",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${instrumentSans.className} bg-light text-dark `}
      >
        {children}
      </body>
    </html>
  );
}
