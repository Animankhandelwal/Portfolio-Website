import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Animan Khandelwal | Portfolio",
  description: "Car-themed ML portfolio with 3D animations and AI chatbot",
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