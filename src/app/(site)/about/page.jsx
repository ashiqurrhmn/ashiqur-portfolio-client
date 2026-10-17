import Image from "next/image";
import Link from "next/link";
import { portfolioData } from "@/lib/data";
import FadeInBox from "@/components/FadeInBox";

export default async function About() {
  let dbData = {};
  let resumeData = {};
  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/personal-info`, { cache: 'no-store' });
    if (res.ok) {
      dbData = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch data for about page:", error);
  }

  try {
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/resume`, { cache: 'no-store' });
    if (res.ok) {
      resumeData = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch resume data for about page:", error);
  }

  const bootcampList = resumeData?.bootcamp || portfolioData.cv.bootcamp || portfolioData.bootcamp || [];
  const educationList = resumeData?.education || portfolioData.cv.education || portfolioData.education || [];

  return (
    <section className="about-area" style={{ paddingTop: "80px" }}>
      {/* Top: Image + Self Summary */}
      <div className="flex flex-col md:flex-row items-start gap-6">
        {/* Profile Image */}
        <div>
          <FadeInBox delay={0.1}>
            <div className="about-image-box shadow-box">
              <Image
                src="/images/bg1.png"
                alt="BG"
                className="bg-img"
                width={600}
                height={400}
              />
              <div className="image-inner">
                <Image
                  src={dbData.about_image || "/profile_pic.jpg"}
                  alt="About Me"
                  width={370}
                  height={370}
                  priority
                />
              </div>
            </div>
          </FadeInBox>
        </div>

        {/* Self Summary */}
        <div className="about-details flex-1">
          <FadeInBox delay={0.2}>
            <h1 className="section-heading mb-10">
              <Image src="/images/star-2.png" alt="Star" width={25} height={25} />
              <span style={{
                background: "linear-gradient(135deg, #f3f4f6 0%, #9ca3af 50%, #4b5563 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
                color: "transparent",
                display: "inline-block",
                paddingTop: "20px",
                paddingBottom: "20px"
              }}>
                Self-summary
              </span>
              <Image src="/images/star-2.png" alt="Star" width={25} height={25} />
            </h1>
            <div className="about-details-inner shadow-box">
              <img src="/images/icon2.png" alt="Star" />
              <h1>{dbData.name || portfolioData.name}</h1>
              <p>{dbData.description_long || portfolioData.description_long}</p>
            </div>
          </FadeInBox>
        </div>
      </div>

      {/* Experience & Education */}
      <div className="flex flex-col md:flex-row gap-6 mt-6">
        {/* Experience */}
        <div className="w-full md:w-1/2">
          <FadeInBox delay={0.1}>
            <div className="about-edc-exp about-experience shadow-box">
              <Image
                src="/images/bg1.png"
                alt="BG"
                className="bg-img"
                width={600}
                height={400}
              />
              <h3>BOOTCAMP</h3>
              <ul>
                {bootcampList.slice(0, 1).map((exp, i) => (
                  <li key={i}>
                    <p className="date">{exp.year}</p>
                    <h2>{exp.role}</h2>
                    <p className="type">{exp.company || exp.details || exp.company}</p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInBox>
        </div>

        {/* Education */}
        <div className="w-full md:w-1/2">
          <FadeInBox delay={0.3}>
            <div className="about-edc-exp about-education shadow-box">
              <Image
                src="/images/bg1.png"
                alt="BG"
                className="bg-img"
                width={600}
                height={400}
              />
              <h3>EDUCATION</h3>
              <ul>
                {educationList.slice(0, 1).map((edu, i) => (
                  <li key={i}>
                    <p className="date">{edu.year || edu.period}</p>
                    <h2>{edu.degree}</h2>
                    <p className="type">{edu.institution}</p>
                  </li>
                ))}
              </ul>
            </div>
          </FadeInBox>
        </div>
      </div>

      {/* Bottom Row: Profiles + Work Together + Credentials */}
      <div className="row flex flex-col md:flex-row gap-6 mt-6">
        {/* Profiles */}
        <div>
          <FadeInBox delay={0.1}>
            <div className="about-profile-box info-box shadow-box h-full">
              <Image
                src="/images/bg1.png"
                alt="BG"
                className="bg-img"
                width={600}
                height={400}
              />
              <div className="inner-profile-icons shadow-box">
                <a
                  href={dbData.social_github || portfolioData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
                <a
                  href={dbData.social_linkedin || portfolioData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                    <rect width="4" height="12" x="2" y="9" />
                    <circle cx="4" cy="4" r="2" />
                  </svg>
                </a>
              </div>
              <div className="flex items-center justify-between">
                <div className="infos">
                  <h4>STAY WITH ME</h4>
                  <h1>Profiles</h1>
                </div>
                <a href="/contact" className="about-btn">
                  <Image
                    src="/images/icon.svg"
                    alt="Button"
                    width={40}
                    height={40}
                  />
                </a>
              </div>
            </div>
          </FadeInBox>
        </div>

        {/* Let's Work Together */}
        <div className="flex-1">
          <FadeInBox delay={0.2}>
            <div className="about-contact-box info-box shadow-box">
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

        {/* Credentials */}
        <div>
          <FadeInBox delay={0.3}>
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
                src="/assets/logo-1.png"
                alt="Sign"
                className="sign"
                width={100}
                height={80}
                style={{ display: "block", margin: "auto auto 16px auto" }}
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
          </FadeInBox>
        </div>
      </div>
    </section>
  );
}
