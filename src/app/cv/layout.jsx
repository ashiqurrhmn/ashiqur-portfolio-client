import { Poppins } from "next/font/google";
import "../globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
});

export const metadata = {
  title: "Resume — Md. Ashiqur Rahman",
  description: "Resume & CV of Md. Ashiqur Rahman",
};

// Standalone layout: the /cv route renders without the site Navbar/Footer
// to give it a "new window" resume feel.
export default function CvLayout({ children }) {
  return (
    <div className={`${poppins.variable} cv-page font-[var(--font-poppins)]`}>
      {children}
    </div>
  );
}
