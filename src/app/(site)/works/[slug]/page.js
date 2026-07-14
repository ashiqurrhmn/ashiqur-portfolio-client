import Image from "next/image";
import Link from "next/link";

// Placeholder project data - you can edit this later
const projects = [
  {
    slug: "z-mart",
    title: "Z-MART",
    category: "Flutter App",
    summary: "E-Commerce app developed in Flutter",
    description:
      "A full-featured e-commerce mobile application built with Flutter, featuring product browsing, cart management, and order processing.",
    image: "/images/projects/project-2/project-banner-1.jpg",
    client: "Personal",
    role: "Flutter Developer",
    year: "2024",
    tags: ["Flutter", "Dart", "Firebase"],
  },
  {
    slug: "riyotex",
    title: "Riyotex",
    category: "Laravel App",
    summary: "Laravel E-Commerce for Brand Shop",
    description:
      "An e-commerce platform for a brand shop built with Laravel, featuring product management and payment integration.",
    image: "/images/projects/project-3/project-banner-2.jpg",
    client: "Riyotex",
    role: "Full Stack Developer",
    year: "2024",
    tags: ["Laravel", "PHP", "MySQL"],
  },
  {
    slug: "ayat-insights",
    title: "Ayat & Insights",
    category: "Mobile App",
    summary: "An Islamic Learning App",
    description:
      "An Islamic learning and insights application for daily spiritual growth.",
    image: "/images/projects/project-4/project-banner-3.jpg",
    client: "Personal",
    role: "Developer",
    year: "2023",
    tags: ["Flutter", "API"],
  },
  {
    slug: "world-time",
    title: "World Time",
    category: "Mobile App",
    summary: "A Realtime weather and time syncing app",
    description:
      "Mobile app to show real-time weather information based on location with time.",
    image: "/images/projects/project-5/project-banner-4.jpg",
    client: "Personal",
    role: "Developer",
    year: "2023",
    tags: ["Flutter", "API", "Dart"],
  },
  {
    slug: "project-tracking",
    title: "Project Tracking System",
    category: "Web App",
    summary: "Final year project management",
    description:
      "An online system designed to streamline the management and tracking of final year projects for students and faculty members.",
    image: "/images/projects/project-1/project-banner-1.jpg",
    client: "University",
    role: "Full Stack Developer",
    year: "2024",
    tags: ["Laravel", "React", "MySQL"],
  },
  {
    slug: "smart-home",
    title: "Smart Home",
    category: "IoT App",
    summary: "Home IoT Device management",
    description: "A smart home application for managing IoT devices remotely.",
    image: "/images/projects/project-6/project-banner-5.jpg",
    client: "Personal",
    role: "Developer",
    year: "2023",
    tags: ["Flutter", "IoT", "Firebase"],
  },
];

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  return params.then(async ({ slug }) => {
    let dbProjects = [];
    try {
      const API_URL =
        process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
        "http://localhost:5000";
      const res = await fetch(`${API_URL}/api/projects`);
      if (res.ok) dbProjects = await res.json();
    } catch (e) {}

    const projectsList =
      dbProjects && dbProjects.length > 0 ? dbProjects : projects;
    const project = projectsList.find((p) => p.id === slug || p.slug === slug);

    if (!project) return { title: "Not Found" };
    return {
      title: project.title,
      description: project.description || project.summary,
    };
  });
}

export default async function WorkDetailsPage({ params }) {
  const { slug } = await params;

  let dbProjects = [];
  try {
    const API_URL =
      process.env.NEXT_PUBLIC_API_URL?.replace("/api", "") ||
      "http://localhost:5000";
    const res = await fetch(`${API_URL}/api/projects`, { cache: "no-store" });
    if (res.ok) dbProjects = await res.json();
  } catch (error) {
    console.error("Failed to fetch project details from DB:", error);
  }

  const projectsList =
    dbProjects && dbProjects.length > 0 ? dbProjects : projects;
  const project = projectsList.find((p) => p.id === slug || p.slug === slug);

  if (!project) {
    return (
      <div className="text-center py-20">
        <h1 className="text-4xl font-bold text-white">Project Not Found</h1>
      </div>
    );
  }

  const currentIndex = projectsList.findIndex((p) => (p.slug || p.id) === slug);
  const nextProject = projectsList[(currentIndex + 1) % projectsList.length];
  const prevProject = projectsList[(currentIndex - 1 + projectsList.length) % projectsList.length];

  return (
    <section style={{ paddingTop: "80px" }}>
      {/* Back */}
      <Link
        href="/works"
        className="text-sm text-[#bcbcbc] hover:text-white transition-colors mb-8 inline-flex items-center gap-2"
      >
        ← Back to all works
      </Link>

      <div className="flex flex-col lg:flex-row gap-10">
        {/* Left Column: Photo */}
        <div className="lg:w-[45%] flex flex-col gap-8">
          <div
            className="shadow-box overflow-hidden group cursor-pointer"
            style={{ borderRadius: "30px" }}
          >
            <Image
              src="/images/bg1.png"
              alt="BG"
              className="bg-img"
              width={800}
              height={800}
            />
            <div className="relative aspect-square w-full overflow-hidden" style={{ borderRadius: "30px", zIndex: 2 }}>
              <Image
                src={project.image || project.photo || "/images/projects/project-1/project-banner-1.jpg"}
                alt={project.title}
                fill
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                priority
              />
            </div>
          </div>

          {project.features && (project.features.length > 0 || typeof project.features === "string") && (
            <div className="shadow-box" style={{ padding: "36px" }}>
              <Image src="/images/bg1.png" alt="BG" className="bg-img" width={800} height={400} />
              <h2 className="text-lg font-semibold uppercase tracking-wider text-white mb-4">
                Key Features
              </h2>
              {Array.isArray(project.features) ? (
                <div className="flex flex-col gap-4">
                  {project.features.map((feature, i) => {
                    const isObject = typeof feature === 'object' && feature !== null;

                    if (isObject) {
                      // New structured format: { title, points }
                      return (
                        <div key={i} className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.01] border border-white/10 p-5 hover:border-[#00f7ff]/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,247,255,0.05)] hover:-translate-y-1">
                          {/* Left Accent Border */}
                          <div className="absolute top-0 left-0 w-1 h-full bg-[#00f7ff]/40 group-hover:bg-[#00f7ff] transition-colors"></div>
                          
                          {/* Feature Title */}
                          {feature.title && (
                            <h3 className="text-white font-semibold text-base mb-3 ml-4">{feature.title}</h3>
                          )}
                          
                          {/* Bullet Points */}
                          {Array.isArray(feature.points) && feature.points.length > 0 && (
                            <ul className="space-y-2 ml-4">
                              {feature.points.filter(p => p && p.trim()).map((point, j) => (
                                <li key={j} className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 font-light">
                                  <span className="text-[#00f7ff] mt-1 flex-shrink-0">•</span>
                                  <span className="opacity-90" dangerouslySetInnerHTML={{
                                    __html: point.replace(/\*\*(.*?)\*\*/g, '<strong class="text-white font-medium">$1</strong>')
                                  }} />
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      );
                    }

                    // Old flat string format (backward compatibility)
                    return (
                      <div key={i} className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.01] border border-white/10 p-5 hover:border-[#00f7ff]/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(0,247,255,0.05)] hover:-translate-y-1">
                        {/* Left Accent Border */}
                        <div className="absolute top-0 left-0 w-1 h-full bg-[#00f7ff]/40 group-hover:bg-[#00f7ff] transition-colors"></div>
                        
                        <div className="ml-4">
                          {/* Feature Text */}
                          <div className="text-sm leading-relaxed text-gray-300 font-light">
                            {feature.includes('-') ? (
                              <>
                                <span className="text-white font-medium block mb-1 text-base">{feature.split('-')[0].trim()}</span>
                                <span className="opacity-80">{feature.substring(feature.indexOf('-') + 1).trim()}</span>
                              </>
                            ) : (
                              <span className="opacity-90 text-white">{feature}</span>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-white opacity-80 leading-relaxed text-base whitespace-pre-line">
                  {project.features}
                </p>
              )}
            </div>
          )}
        </div>

        {/* Right Column: All Content */}
        <div className="lg:w-[55%] flex flex-col gap-8">
          
          {/* Header Info */}
          <div className="shadow-box" style={{ padding: "36px" }}>
            <Image src="/images/bg1.png" alt="BG" className="bg-img" width={800} height={400} />
            <p className="text-sm uppercase tracking-widest text-[#bcbcbc] opacity-50 mb-2">
              {project.type || project.category}
            </p>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {project.title}
            </h1>
            <p className="text-base text-white opacity-80 leading-relaxed">
              {project.summary}
            </p>
          </div>

          {/* Key Info Details */}
          <div className="shadow-box" style={{ padding: "36px" }}>
            <Image src="/images/bg1.png" alt="BG" className="bg-img" width={800} height={400} />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="info-row">
                <p className="text-xs uppercase tracking-wider text-[#bcbcbc] opacity-50">Category</p>
                <p className="text-white font-medium mt-1 uppercase">{project.type || project.category || "N/A"}</p>
              </div>
              
              {(project.uploadTime || project.year) && (
                <div className="info-row">
                  <p className="text-xs uppercase tracking-wider text-[#bcbcbc] opacity-50">{project.uploadTime ? "Added On" : "Year"}</p>
                  <p className="text-white font-medium mt-1">
                    {project.uploadTime 
                      ? new Date(project.uploadTime).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }) 
                      : project.year}
                  </p>
                </div>
              )}
              
              {project.liveLink && (
                <div className="info-row">
                  <p className="text-xs uppercase tracking-wider text-[#bcbcbc] opacity-50">Live Preview</p>
                  <a href={project.liveLink} target="_blank" rel="noreferrer" className="text-[#00f7ff] font-medium mt-1 inline-block hover:underline">
                    Visit Project ↗
                  </a>
                </div>
              )}
              
              {project.githubLink && (
                <div className="info-row">
                  <p className="text-xs uppercase tracking-wider text-[#bcbcbc] opacity-50">Source Code</p>
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="text-white font-medium mt-1 inline-flex items-center gap-2 hover:text-[#00f7ff] transition-colors">
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                    GitHub Repository ↗
                  </a>
                </div>
              )}
              
              {project.videoLink && (
                <div className="info-row">
                  <p className="text-xs uppercase tracking-wider text-[#bcbcbc] opacity-50">Video Demo</p>
                  <a href={project.videoLink} target="_blank" rel="noreferrer" className="text-[#00f7ff] font-medium mt-1 inline-block hover:underline">
                    Watch Video ↗
                  </a>
                </div>
              )}
            </div>
          </div>

          {/* Description */}
          <div className="shadow-box" style={{ padding: "36px" }}>
            <Image src="/images/bg1.png" alt="BG" className="bg-img" width={800} height={800} />
            <h2 className="text-lg font-semibold uppercase tracking-wider text-white mb-4">
              About the project
            </h2>
            <p className="text-white opacity-80 leading-relaxed text-base whitespace-pre-line">
              {project.description}
            </p>
          </div>

          {/* Technologies */}
          <div className="shadow-box" style={{ padding: "36px" }}>
            <Image src="/images/bg1.png" alt="BG" className="bg-img" width={800} height={400} />
            <h2 className="text-lg font-semibold uppercase tracking-wider text-white mb-4">
              Technologies Used
            </h2>
            <div className="flex flex-wrap gap-3">
              {(typeof (project.technologies || project.tags) === "string"
                ? (project.technologies || project.tags).split(",").map((t) => t.trim())
                : project.technologies || project.tags || []
              ).map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 bg-[#00f7ff]/5 hover:bg-[#00f7ff]/10 px-5 py-2 text-sm font-medium text-white transition-colors"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Project Navigation */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Previous Project */}
            {prevProject && (
              <Link
                href={`/works/${prevProject.slug || prevProject.id}`}
                className="shadow-box flex flex-col justify-center items-center text-center p-6 group transition-all hover:-translate-y-1 hover:border-[#00f7ff]/30"
              >
                <Image src="/images/bg1.png" alt="BG" className="bg-img" width={400} height={200} />
                <p className="text-[10px] uppercase tracking-widest text-[#bcbcbc] opacity-50 mb-1">
                  ← Previous
                </p>
                <h3 className="text-lg font-bold text-white group-hover:text-[#00f7ff] transition-colors line-clamp-1">
                  {prevProject.title}
                </h3>
              </Link>
            )}

            {/* Next Project */}
            {nextProject && (
              <Link
                href={`/works/${nextProject.slug || nextProject.id}`}
                className="shadow-box flex flex-col justify-center items-center text-center p-6 group transition-all hover:-translate-y-1 hover:border-[#00f7ff]/30"
              >
                <Image src="/images/bg1.png" alt="BG" className="bg-img" width={400} height={200} />
                <p className="text-[10px] uppercase tracking-widest text-[#bcbcbc] opacity-50 mb-1">
                  Next →
                </p>
                <h3 className="text-lg font-bold text-white group-hover:text-[#00f7ff] transition-colors line-clamp-1">
                  {nextProject.title}
                </h3>
              </Link>
            )}
          </div>
        </div>
      </div>

    </section>
  );
}
