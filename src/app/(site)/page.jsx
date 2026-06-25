import Image from "next/image";
import Link from "next/link";
import { portfolioData } from "@/lib/data";
import FadeInBox from "@/components/FadeInBox";

export default async function Home() {
  let dbData = {};
  let dbProjects = [];
  try {
    const [infoRes, projectsRes] = await Promise.all([
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/personal-info`, {
        cache: "no-store",
      }),
      fetch(`${process.env.NEXT_PUBLIC_API_URL}/projects`, {
        cache: "no-store",
      }),
    ]);
    if (infoRes.ok) {
      dbData = await infoRes.json();
    }
    if (projectsRes.ok) {
      dbProjects = await projectsRes.json();
    }
  } catch (error) {
    console.error("Failed to fetch data for home page:", error);
  }

  const sourceProjects =
    dbProjects.length > 0 ? dbProjects : portfolioData.featuredProjects;
  const marqueeProjects = [...sourceProjects]
    .sort((a, b) => {
      const serialA = a.serial ? parseInt(a.serial) : Infinity;
      const serialB = b.serial ? parseInt(b.serial) : Infinity;
      return serialA - serialB;
    })
    .slice(0, 5);

  return (
    <section className="about-area" style={{ paddingTop: "80px" }}>
      <div className="row flex flex-col md:flex-row gap-6">
        {/* Left Column - About Me Box */}
        <div className="w-full md:w-1/2">
          <FadeInBox delay={0.1}>
            <div className="about-me-box shadow-box">
              <Link className="overlay-link" href="/about" />
              <Image
                src="/images/bg1.png"
                alt="BG"
                className="bg-img"
                width={600}
                height={400}
              />
              <div className="img-box">
                <Image
                  src={dbData.home_image || "/profile_pic.jpg"}
                  alt="About Me"
                  width={224}
                  height={224}
                  priority
                />
              </div>
              <div className="infos">
                <h1
                  style={{
                    background:
                      "linear-gradient(135deg, #f3f4f6 0%, #9ca3af 50%, #4b5563 100%)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    backgroundClip: "text",
                    color: "transparent",
                  }}
                  className="pb-1"
                >
                  {dbData.name || portfolioData.name}
                </h1>
                <p className="text-sm font-semibold tracking-widest text-[#5bc0be] uppercase mt-1 mb-2">
                  {dbData.role || portfolioData.role}
                </p>
                <span className="about-btn">
                  <Image
                    src="/images/icon.svg"
                    alt="Button"
                    width={40}
                    height={40}
                  />
                </span>
              </div>
            </div>
          </FadeInBox>
        </div>

        {/* Right Column */}
        <div className="w-full md:w-1/2">
          <div className="about-credentials-wrap">
            {/* Marquee Banner */}
            <FadeInBox delay={0.2}>
              <div className="banner shadow-box">
                <div className="marquee">
                  <div>
                    <span>
                      LATEST WORK AND <b>FEATURED</b>
                      {marqueeProjects.map((p, i) => (
                        <span key={i}>
                          <Image
                            src="/images/star1.svg"
                            alt="Star"
                            width={12}
                            height={12}
                            className="inline-block mx-1"
                          />
                          <span className="font-bold">{p.title}</span> -{" "}
                          <span className="text-sm font-light text-white/70 ml-1">
                            {p.summary}
                          </span>
                        </span>
                      ))}
                      <Image
                        src="/images/star1.svg"
                        alt="Star"
                        width={12}
                        height={12}
                        className="inline-block mx-1"
                      />
                    </span>
                  </div>
                </div>
              </div>
            </FadeInBox>

            {/* Credentials & Projects Row */}
            <FadeInBox delay={0.3}>
              <div className="flex gap-4 md:gap-6">
                {/* Credentials */}
                <div className="flex-1 min-w-0">
                  <div className="about-crenditials-box info-box shadow-box h-full">
                    <Link className="overlay-link" href="/cv" />
                    <Image
                      src="/images/bg1.png"
                      alt="BG"
                      className="bg-img"
                      width={600}
                      height={400}
                    />
                    <Image
                      src="/assets/logo1.png"
                      alt="Logo"
                      className="sign-img"
                      width={100}
                      height={80}
                      style={{
                        display: "block",
                        margin: "auto auto 16px auto",
                      }}
                    />
                    <div className="flex items-center justify-between">
                      <div className="infos">
                        <h4>more about me</h4>
                        <h1>Credentials</h1>
                      </div>
                      <span className="about-btn">
                        <Image
                          src="/images/icon.svg"
                          alt="Button"
                          width={40}
                          height={40}
                        />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Projects */}
                <div className="flex-1 min-w-0">
                  <div className="about-project-box info-box shadow-box h-full">
                    <Link className="overlay-link" href="/works" />
                    <Image
                      src="/images/bg1.png"
                      alt="BG"
                      className="bg-img"
                      width={600}
                      height={400}
                    />
                    <Image
                      src="/images/my-works.png"
                      alt="My Works"
                      width={300}
                      height={200}
                      style={{
                        display: "block",
                        margin: "auto auto 16px auto",
                      }}
                    />
                    <div className="flex items-center justify-between">
                      <div className="infos">
                        <h4>SHOWCASE</h4>
                        <h1>Projects</h1>
                      </div>
                      <span className="about-btn">
                        <Image
                          src="/images/icon.svg"
                          alt="Button"
                          width={40}
                          height={40}
                        />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </FadeInBox>
          </div>
        </div>
      </div>

      {/* Bottom Row: Stats + Contact */}
      <div className="flex gap-4 md:gap-6 mt-6">
        {/* Stats */}
        <div className="hidden md:block flex-1 min-w-0">
          <FadeInBox delay={0.1}>
            <div className="about-client-box info-box shadow-box h-full flex flex-col justify-center">
              <Image
                src="/images/bg1.png"
                alt="BG"
                className="bg-img"
                width={600}
                height={400}
              />
              <div className="clients flex flex-col lg:flex-row items-center lg:items-start gap-4 md:gap-6 justify-center text-center lg:text-left">
                <div className="client-item">
                  <h1>
                    {dbData.experienceYears || portfolioData.experienceYears}
                  </h1>
                  <p className="text-[10px] sm:text-xs md:text-sm">
                    Years <br className="hidden lg:block" />
                    Experience
                  </p>
                </div>
                <div className="client-item">
                  <h1>
                    {dbData.clientsWorldwide || portfolioData.clientsWorldwide}
                  </h1>
                  <p className="text-[10px] sm:text-xs md:text-sm">
                    CLIENTS <br className="hidden lg:block" />
                    WORLDWIDE
                  </p>
                </div>
                <div className="client-item">
                  <h1>{dbData.totalProjects || portfolioData.totalProjects}</h1>
                  <p className="text-[10px] sm:text-xs md:text-sm">
                    Total <br className="hidden lg:block" />
                    Projects
                  </p>
                </div>
              </div>
            </div>
          </FadeInBox>
        </div>

        {/* Let's Work Together */}
        <div className="flex-1 min-w-0">
          <FadeInBox delay={0.2}>
            <div className="about-contact-box info-box shadow-box h-full flex flex-col justify-between">
              <Link className="overlay-link" href="/contact" />
              <Image
                src="/images/bg1.png"
                alt="BG"
                className="bg-img"
                width={600}
                height={400}
              />
              <Image
                src="/images/icon2.png"
                alt="Icon"
                className="star-icon"
                width={20}
                height={20}
              />
              <h1>
                Let&apos;s <br />
                work <span>together.</span>
              </h1>
              <span className="about-btn">
                <Image
                  src="/images/icon.svg"
                  alt="Button"
                  width={40}
                  height={40}
                />
              </span>
            </div>
          </FadeInBox>
        </div>
      </div>
    </section>
  );
}
