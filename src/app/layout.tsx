import type { Metadata } from "next";
import { Inter, Manrope } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://andrie-pabello-portfolio.vercel.app/"),
  title: {
    default: "Andrie Pabello | Junior Software Engineer",
    template: "%s | Andrie Pabello",
  },
  description:
    "Explore the portfolio of Andrie Pabello, a Junior Software Engineer specializing in full-stack development, REST APIs, backend engineering, and relational databases.",

  openGraph: {
    title: "Andrie Pabello | Junior Software Engineer",
    description:
      "Building reliable web applications and scalable software solutions.",
    siteName: "Andrie Pabello Portfolio",
    locale: "en_PH",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "Andrie Pabello | Junior Software Engineer",
    description:
      "Explore my software development projects, technical skills, and experience.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${manrope.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
