import Image from "next/image";
import Link from "next/link";
import { portfolioData } from "@/lib/data";
import WorksGrid from "@/components/WorksGrid";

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

  return (
    <section className="projects-area" style={{ paddingTop: "65px" }}>
      <WorksGrid projectsList={projectsList} />
    </section>
  );
}
