import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "CBOS Customer Information Update",
  description: "Public customer information update portal for CBOS AUF requests.",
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
