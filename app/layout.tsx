import type { Metadata } from "next";
import { Kantumruy_Pro } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";

const kantumruyPro = Kantumruy_Pro({
  subsets: ["khmer", "latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Dentesy - ប្រព័ន្ធគ្រប់គ្រងគ្លីនិកធ្មេញ",
  description: "ប្រព័ន្ធគ្រប់គ្រងគ្លីនិកធ្មេញទំនើប",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="km" suppressHydrationWarning>
      <body className={kantumruyPro.className}>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
