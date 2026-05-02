import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Texas Tailored Concrete",
  description:
    "Concrete driveway repair, curb repair, sidewalks, and patios in Texas.",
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