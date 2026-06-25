import FadeInBox from "@/components/FadeInBox";

export default function CvSkeleton() {
  return (
    <main className="cv-page">
      {/* ============ SIDEBAR SKELETON ============ */}
      <FadeInBox delay={0.1} className="w-full xl:w-max">
        <aside className="sidebar animate-pulse">
          <div className="sidebar-info flex flex-col items-center">
            <div className="w-24 h-24 xl:w-40 xl:h-40 rounded-full bg-white/10 mb-6 shrink-0"></div>
            <div className="h-6 xl:h-8 bg-white/10 rounded-md w-3/4 mb-4"></div>
            <div className="h-6 bg-white/10 rounded-full w-1/2 mb-8"></div>
            <div className="w-full h-[1px] bg-white/5 my-4"></div>
            
            {/* Contacts Skeleton */}
            <div className="w-full space-y-6 mt-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 shrink-0"></div>
                  <div className="flex flex-col gap-2 w-full">
                    <div className="h-3 bg-white/10 rounded w-1/3"></div>
                    <div className="h-4 bg-white/10 rounded w-3/4"></div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="w-full h-[1px] bg-white/5 my-6"></div>
            
            {/* Socials Skeleton */}
            <div className="flex gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="w-10 h-10 rounded-xl bg-white/10"></div>
              ))}
            </div>
          </div>
        </aside>
      </FadeInBox>

      {/* ============ MAIN CONTENT SKELETON ============ */}
      <div className="main-content">
        <FadeInBox delay={0.1} className="relative z-10">
          <nav className="cv-navbar animate-pulse">
            <ul className="navbar-list">
              {[1, 2, 3, 4].map((i) => (
                <li key={i} className="navbar-item">
                  <div className="w-16 h-4 bg-white/10 rounded"></div>
                </li>
              ))}
            </ul>
          </nav>
        </FadeInBox>

        <article className="about active animate-pulse">
          <header>
            <div className="h-8 bg-white/10 rounded w-40 mb-6 mt-4"></div>
          </header>

          <section className="about-text">
            <div className="space-y-4 mb-8">
              <div className="h-4 bg-white/10 rounded w-full"></div>
              <div className="h-4 bg-white/10 rounded w-full"></div>
              <div className="h-4 bg-white/10 rounded w-11/12"></div>
              <div className="h-4 bg-white/10 rounded w-5/6"></div>
            </div>
          </section>

          {/* Services Skeleton */}
          <section className="service">
            <div className="h-6 bg-white/10 rounded w-32 mb-6"></div>
            <ul className="service-list">
              {[1, 2, 3, 4].map((i) => (
                <li key={i} className="service-item bg-white/5 border border-white/10 h-32 rounded-2xl flex items-center p-6 gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white/10 shrink-0"></div>
                  <div className="flex flex-col gap-3 w-full">
                    <div className="h-5 bg-white/10 rounded w-1/2"></div>
                    <div className="h-4 bg-white/10 rounded w-full"></div>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </div>
    </main>
  );
}
