import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Japan Countdown ✈ 🌸",
  description: "Counting down the days to our Japan adventure — May 10, 2026",
  openGraph: {
    title: "Japan Countdown 🌸",
    description: "Counting down to Japan — May 10, 2026",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
