import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "icloud service lampung",
  description: "indonesian first online door to door apple service",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body className="bg-green-50">{children}</body>
    </html>
  );
}
