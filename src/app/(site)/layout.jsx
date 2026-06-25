import Navbar from "@/components/navbar";
import Footer from "@/components/footer";

// The page transition lives in the root `app/template.jsx` so it is shared
// across every route. Nothing extra is needed here.
export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <main className="flex-1 max-w-[1170px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {children}
      </main>
      <Footer />
    </>
  );
}
