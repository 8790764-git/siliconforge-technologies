import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SiliconForge Technologies",
  description: "Full-stack Next.js application for SiliconForge Technologies.",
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
