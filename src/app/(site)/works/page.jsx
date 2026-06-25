import Image from "next/image";
import Link from "next/link";
import { portfolioData } from "@/lib/data";
import FadeInBox from "@/components/FadeInBox";

// Placeholder project data for the works page - you can edit this later
const projects = [
  {
    slug: "z-mart",
    title: "Z-MART",
    description: "E-Commerce app developped in flutter",
    technologies: ["Flutter", "Dart", "Firebase"],
    image: "/images/projects/project-2/project-banner-1.jpg",
  },
  {
    slug: "riyotex",
    title: "Riyotex",
    description: "Laravel E-Commerce for Brand Shop",
    technologies: ["Laravel", "MySQL", "Bootstrap"],
    image: "/images/projects/project-3/project-banner-2.jpg",
  },
  {
    slug: "ayat-insights",
    title: "Ayat & Insights",
    description: "An Islamic Learning App",
    technologies: ["React Native", "Node.js", "MongoDB"],
    image: "/images/projects/project-4/project-banner-3.jpg",
  },
  {
    slug: "world-time",
    title: "World Time",
    description: "A Realtime weather and time syncing app",
    technologies: ["Next.js", "Tailwind CSS", "API"],
    image: "/images/projects/project-5/project-banner-4.jpg",
  },
  {
    slug: "project-tracking",
    title: "Project Tracking System",
    description: "Final year project management",
    technologies: ["React", "Express", "MongoDB"],
    image: "/images/projects/project-1/project-banner-1.jpg",
  },
  {
    slug: "smart-home",
    title: "Smart Home",
    description: "Home IoT Device management",
    technologies: ["IoT", "Python", "React"],
    image: "/images/projects/project-6/project-banner-5.jpg",
  },
];

export default async function Works() {
  let dbProjects = [];
  try {
    const API_URL =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
      "http://localhost:5000";
    const res = await fetch(`${API_URL}/api/projects`, { cache: "no-store" });
    if (res.ok) {
      dbProjects = await res.json();
    }
  } catch (error) {
    console.error("Failed to fetch projects from DB:", error);
  }

  let projectsList =
    dbProjects && dbProjects.length > 0 ? dbProjects : projects;
  projectsList.sort((a, b) => {
    const sA = parseInt(a.serial) || Number.MAX_SAFE_INTEGER;
    const sB = parseInt(b.serial) || Number.MAX_SAFE_INTEGER;
    return sA - sB;
  });

  // Split into left column (first 2) and right column (rest in pairs)
  const leftProjects = projectsList.slice(0, 2);
  const rightProjects = projectsList.slice(2);

  return (
    <section className="projects-area" style={{ paddingTop: "65px" }}>
      <div className="flex flex-col md:flex-row gap-6">
        {/* Left Column */}
        <div className="w-full md:w-1/3 flex flex-col gap-6">
          {leftProjects.map((project, index) => {
            const slug = project.slug || project.id;
            return (
              <div key={slug}>
                <FadeInBox delay={0.1 + index * 0.1}>
                  <div className="project-item shadow-box group relative overflow-hidden">
                    <Link
                      className="overlay-link z-30"
                      href={`/works/${slug}`}
                    />
                    <Image
                      src="/images/bg1.png"
                      alt="BG"
                      className="bg-img"
                      width={600}
                      height={400}
                    />
                    <div className="project-img relative overflow-hidden">
                      <Image
                        className="main-img transition-transform duration-500 group-hover:scale-105"
                        src={
                          project.image ||
                          project.photo ||
                          "/images/projects/project-1/project-banner-1.jpg"
                        }
                        alt={project.title}
                        width={600}
                        height={400}
                      />
                      <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                        <span className="bg-[#00f7ff] text-[#0f0f0f] px-6 py-2 rounded-full font-semibold tracking-wide shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                          View
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="project-info">
                        <h1>{project.title}</h1>
                        <p className="mt-2 text-gray-400">
                          {project.summary || project.description}
                        </p>
                        <div className="flex flex-wrap gap-2 mt-3 relative z-20">
                          {(typeof (project.technologies || project.tags) ===
                          "string"
                            ? (project.technologies || project.tags)
                                .split(",")
                                .map((t) => t.trim())
                            : project.technologies || project.tags || []
                          )
                            .slice(0, 4)
                            .map((tech) => (
                              <span
                                key={tech}
                                className="bg-[#1a1a1a] text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-white/5"
                              >
                                {tech}
                              </span>
                            ))}
                        </div>
                      </div>
                      <span className="project-btn">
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
            );
          })}
        </div>

        {/* Right Column */}
        <div className="w-full md:w-2/3">
          {/* Section Heading */}
          <FadeInBox delay={0.1}>
            <h1 className="section-heading mb-10">
              <Image
                src="/images/star-2.png"
                alt="Star"
                width={25}
                height={25}
              />
              <span
                style={{
                  background:
                    "linear-gradient(135deg, #f3f4f6 0%, #9ca3af 50%, #4b5563 100%)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                  color: "transparent",
                  display: "inline-block",
                  paddingTop: "20px",
                  paddingBottom: "20px",
                }}
              >
                My Projects
              </span>
              <Image
                src="/images/star-2.png"
                alt="Star"
                width={25}
                height={25}
              />
            </h1>
          </FadeInBox>

          {/* Pair rows */}
          <div className="columns-1 sm:columns-2 gap-6">
            {rightProjects.map((project, index) => {
              const slug = project.slug || project.id;
              return (
                <div key={slug} className="break-inside-avoid mb-6">
                  <FadeInBox delay={0.2 + index * 0.1}>
                    <div className="project-item shadow-box group relative overflow-hidden">
                      <Link
                        className="overlay-link z-30"
                        href={`/works/${slug}`}
                      />
                      <Image
                        src="/images/bg1.png"
                        alt="BG"
                        className="bg-img"
                        width={600}
                        height={400}
                      />
                      <div className="project-img relative overflow-hidden">
                        <Image
                          className="main-img transition-transform duration-500 group-hover:scale-105"
                          src={
                            project.image ||
                            project.photo ||
                            "/images/projects/project-1/project-banner-1.jpg"
                          }
                          alt={project.title}
                          width={600}
                          height={400}
                        />
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                          <span className="bg-[#00f7ff] text-[#0f0f0f] px-6 py-2 rounded-full font-semibold tracking-wide shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                            View
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="project-info">
                          <h1>{project.title}</h1>
                          <p className="mt-2 text-gray-400">
                            {project.summary || project.description}
                          </p>
                          <div className="flex flex-wrap gap-2 mt-3 relative z-20">
                            {(typeof (project.technologies || project.tags) ===
                            "string"
                              ? (project.technologies || project.tags)
                                  .split(",")
                                  .map((t) => t.trim())
                              : project.technologies || project.tags || []
                            )
                              .slice(0, 4)
                              .map((tech) => (
                                <span
                                  key={tech}
                                  className="bg-[#1a1a1a] text-gray-300 px-3 py-1 rounded-full text-xs font-medium border border-white/5"
                                >
                                  {tech}
                                </span>
                              ))}
                          </div>
                        </div>
                        <span className="project-btn">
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
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
