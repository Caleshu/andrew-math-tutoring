import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Math Tutoring – High School & College | WPI Tutor",
  description:
    "Expert math tutoring for high school and early college students. SAT Math, IB Mathematics, Calculus I–III, Differential Equations, and WPI coursework. Book a session today.",
  openGraph: {
    title: "Math Tutoring – High School & College | WPI Tutor",
    description:
      "Expert math tutoring for high school and early college students. Book a 1:1 session today.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full scroll-smooth`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
