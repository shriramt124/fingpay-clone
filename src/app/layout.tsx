import type { Metadata } from "next";
import { Inter, Roboto } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-roboto",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Fingpay",
  description:
    "Tapits Technologies (Fingpay) is RBI authorised Payment Aggregator for online & physical payments. Digital payments without digital barriers.",
  icons: [
    {
      url: "/wp-content/uploads/2025/11/Group-1000011034.svg",
      type: "image/svg+xml",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${roboto.variable}`}>
      <body id="top">
        {children}
      </body>
    </html>
  );
}
