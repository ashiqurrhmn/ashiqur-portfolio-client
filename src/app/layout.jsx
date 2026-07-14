import { Inter } from "next/font/google";
import "./globals.css";
import NextTopLoader from "nextjs-toploader";

const inter = Inter({ subsets: ["latin"], weight: ["100", "200", "300", "400", "500", "600", "700", "800"] });

export const metadata = {
  title: "Md. Ashiqur Rahman - Portfolio",
  description: "Personal Portfolio of Md. Ashiqur Rahman",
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
