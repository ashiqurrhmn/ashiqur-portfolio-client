import { Inter } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";

const inter = Inter({ subsets: ["latin"], weight: ["100", "200", "300", "400", "500", "600", "700", "800"] });

/** @type {import('next').Metadata} */
export const metadata = {
  metadataBase: new URL("https://ashiqur.me"),
  title: "Ashiqur Rahman | Full Stack Developer",
  description:
    "Explore Ashiqur Rahman's portfolio, full stack projects, and skills in React, Next.js, Node.js, and MongoDB.",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: "Ashiqur Rahman | Full Stack Developer",
    description:
      "Explore my software development projects and technical skills.",
    url: "https://ashiqur.me",
    siteName: "Ashiqur Rahman Portfolio",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${inter.className} min-h-screen flex flex-col bg-[var(--background)] text-[var(--foreground)]`}
        suppressHydrationWarning
      >
        <NextTopLoader color="#00f7ff" showSpinner={false} height={3} />
        {children}
      </body>
    </html>
  );
}
