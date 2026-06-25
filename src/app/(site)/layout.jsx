import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import PageTransition from "@/components/PageTransition";

export default function SiteLayout({ children }) {
  return (
    <>
      <Navbar />
      <PageTransition>
        <main className="flex-1 max-w-[1170px] mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
      </PageTransition>
      <Footer />
    </>
  );
}
