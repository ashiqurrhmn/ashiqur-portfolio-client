"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import FadeInBox from "@/components/FadeInBox";
import { Search, Filter, X } from "lucide-react";

export default function WorksGrid({ projectsList }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [activeModal, setActiveModal] = useState(null); // 'search', 'filter', or null

  // Extract unique types/categories dynamically
  const types = ["All", ...Array.from(
    new Set(
      projectsList.map((p) => {
        if (p.type) return p.type;
        if (p.category) return p.category;
        const techs = typeof (p.technologies || p.tags) === "string" 
           ? (p.technologies || p.tags).split(",") 
           : p.technologies || p.tags || [];
        return techs.length > 0 ? techs[0].trim() : "Other";
      })
    )
  ).filter(Boolean)];

  // Filter projects based on search and type
  const filteredProjects = projectsList.filter((project) => {
    const searchMatch = 
      project.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      project.description?.toLowerCase().includes(searchTerm.toLowerCase()) || 
      project.summary?.toLowerCase().includes(searchTerm.toLowerCase());
      
    let pType = project.type || project.category;
    if (!pType) {
        const techs = typeof (project.technologies || project.tags) === "string" 
           ? (project.technologies || p.tags).split(",") 
           : project.technologies || project.tags || [];
        pType = techs.length > 0 ? techs[0].trim() : "Other";
    }
    const typeMatch = selectedType === "All" || pType === selectedType;

    return searchMatch && typeMatch;
  });

  // Split into left column (first 2) and right column (rest in pairs)
  const leftProjects = filteredProjects.slice(0, 2);
  const rightProjects = filteredProjects.slice(2);

  return (
    <div className="flex flex-col gap-10 relative">
      {/* Search and Filter Icons */}
      <FadeInBox delay={0.1}>
        <div className="flex justify-end items-center gap-4 mb-4">
          {/* Active Filter Indicators (Optional, but good UX) */}
          <div className="flex gap-2 mr-auto">
            {searchTerm && (
              <span className="bg-[#00f7ff]/10 text-[#00f7ff] border border-[#00f7ff]/20 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1">
                Search: {searchTerm}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSearchTerm("")} />
              </span>
            )}
            {selectedType !== "All" && (
              <span className="bg-[#00f7ff]/10 text-[#00f7ff] border border-[#00f7ff]/20 px-3 py-1.5 rounded-full text-xs font-medium flex items-center gap-1">
                Filter: {selectedType}
                <X className="w-3 h-3 cursor-pointer" onClick={() => setSelectedType("All")} />
              </span>
            )}
          </div>
          
          <button 
            onClick={() => setActiveModal('search')} 
            className="p-3 bg-[#111113] border border-white/10 rounded-full hover:bg-white/5 transition-colors shadow-lg group relative"
            title="Search Projects"
          >
            <Search className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
          </button>
          <button 
            onClick={() => setActiveModal('filter')} 
            className="p-3 bg-[#111113] border border-white/10 rounded-full hover:bg-white/5 transition-colors shadow-lg group relative"
            title="Filter by Type"
          >
            <Filter className="w-5 h-5 text-gray-300 group-hover:text-white transition-colors" />
            {selectedType !== "All" && <span className="absolute top-0 right-0 w-3 h-3 bg-[#00f7ff] rounded-full border-2 border-[#111113]"></span>}
          </button>
        </div>
      </FadeInBox>

      {/* Popups / Modals */}
      {activeModal && (
        <div className="fixed inset-0 z-[100] flex items-start justify-center pt-32 p-4 bg-black/80 backdrop-blur-md transition-opacity" onClick={() => setActiveModal(null)}>
          <div 
            className="bg-[#0a0a0b]/95 border border-[#00f7ff]/20 rounded-3xl w-full max-w-sm p-6 shadow-[0_0_50px_rgba(0,247,255,0.1)] relative transform transition-all scale-100 opacity-100 animate-in fade-in slide-in-from-top-10 duration-300" 
            onClick={e => e.stopPropagation()}
          >
            {/* Glowing accent at the top */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-[#00f7ff] to-transparent opacity-50 rounded-full"></div>

            <button onClick={() => setActiveModal(null)} className="absolute top-5 right-5 text-gray-500 hover:text-white hover:rotate-90 transition-all duration-300">
              <X className="w-5 h-5" />
            </button>
            
            {activeModal === 'search' && (
              <div>
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6">Search Projects</h3>
                <div className="relative group">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#00f7ff] group-focus-within:scale-110 transition-transform" />
                  <input
                    type="text"
                    autoFocus
                    placeholder="Type to search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-5 py-3 bg-[#111113] border border-white/5 rounded-xl text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_20px_rgba(0,247,255,0.1)] transition-all"
                  />
                </div>
                <button 
                  onClick={() => setActiveModal(null)} 
                  className="mt-6 w-full py-3 bg-gradient-to-r from-[#00f7ff]/20 to-blue-500/10 border border-[#00f7ff]/40 text-[#00f7ff] font-bold rounded-xl hover:from-[#00f7ff]/30 hover:to-blue-500/20 transition-all shadow-[inset_0_0_20px_rgba(0,247,255,0.1)] hover:shadow-[0_0_20px_rgba(0,247,255,0.2)] transform hover:-translate-y-1"
                >
                  Show Results
                </button>
              </div>
            )}
            
            {activeModal === 'filter' && (
              <div>
                <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-6">Filter by Type</h3>
                <div className="flex flex-col gap-2 max-h-[50vh] overflow-y-auto custom-scrollbar pr-2">
                  {types.map(type => (
                    <button
                      key={type}
                      onClick={() => { setSelectedType(type); setActiveModal(null); }}
                      className={`text-left px-5 py-3 rounded-xl font-medium tracking-wide transition-all duration-300 uppercase text-xs ${
                        selectedType === type 
                          ? "bg-gradient-to-r from-[#00f7ff]/20 to-blue-500/10 text-[#00f7ff] border border-[#00f7ff]/40 shadow-[inset_0_0_20px_rgba(0,247,255,0.1)] transform scale-[1.02]" 
                          : "bg-[#111113] text-gray-400 hover:text-white hover:bg-[#1a1a1c] border border-white/5 hover:border-white/20"
                      }`}
                    >
                      {type === "All" ? "ALL TYPES" : type}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {filteredProjects.length === 0 ? (
        <div className="text-center py-20 bg-[#111113] border border-white/5 rounded-3xl">
          <p className="text-gray-400 text-lg">No projects match your criteria.</p>
          <button onClick={() => { setSearchTerm(""); setSelectedType("All"); }} className="mt-4 text-[#00f7ff] hover:underline">
            Clear filters
          </button>
        </div>
      ) : (
        <>
          {/* Mobile Section Heading */}
          <div className="block md:hidden mb-2 md:mb-6">
            <FadeInBox delay={0.1}>
              <h1 className="section-heading text-xl sm:text-4xl text-center flex justify-center items-center">
                <Image
                  src="/images/star-2.png"
                  alt="Star"
                  width={20}
                  height={20}
                  className="w-5 h-5 sm:w-[25px] sm:h-[25px]"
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
                  }}
                  className="mx-2"
                >
                  My Projects
                </span>
                <Image
                  src="/images/star-2.png"
                  alt="Star"
                  width={20}
                  height={20}
                  className="w-5 h-5 sm:w-[25px] sm:h-[25px]"
                />
              </h1>
            </FadeInBox>
          </div>

          <div className="flex flex-col md:flex-row gap-4 md:gap-6">
            {/* Left Column */}
            <div className="w-full md:w-1/3 grid grid-cols-2 md:flex md:flex-col gap-4 md:gap-6">
              {leftProjects.map((project, index) => {
                const slug = project.slug || project.id || index;
                return (
                  <div key={slug} className="min-w-0">
                    <FadeInBox delay={0.1 + index * 0.1}>
                      <div className="project-item shadow-box group relative overflow-hidden h-full">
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
                            <span className="bg-gradient-to-r from-[#00f7ff]/20 to-blue-500/10 border border-[#00f7ff]/40 text-[#00f7ff] px-6 py-2 rounded-full font-semibold tracking-wide shadow-[inset_0_0_20px_rgba(0,247,255,0.1)] backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-xs sm:text-base">
                              View
                            </span>
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="project-info">
                            <h1 className="text-sm sm:text-2xl">{project.title}</h1>
                            <p className="mt-2 text-gray-400 text-xs sm:text-base line-clamp-2">
                              {project.summary || project.description}
                            </p>
                            <div className="flex flex-wrap gap-1 sm:gap-2 mt-3 relative z-20 flex">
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
                                    className="bg-[#1a1a1a] text-gray-300 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium border border-white/5"
                                  >
                                    {tech}
                                  </span>
                                ))}
                            </div>
                          </div>
                          <span className="project-btn scale-75 sm:scale-100 hidden sm:block">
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
            {rightProjects.length > 0 && (
              <div className="w-full md:w-2/3">
                {/* Desktop Section Heading */}
                <div className="hidden md:block">
                  <FadeInBox delay={0.1}>
                    <h1 className="section-heading mb-10 text-xl sm:text-4xl text-center md:text-left flex justify-center md:justify-start items-center">
                      <Image
                        src="/images/star-2.png"
                        alt="Star"
                        width={20}
                        height={20}
                        className="w-5 h-5 sm:w-[25px] sm:h-[25px]"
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
                        className="mx-2"
                      >
                        My Projects
                      </span>
                      <Image
                        src="/images/star-2.png"
                        alt="Star"
                        width={20}
                        height={20}
                        className="w-5 h-5 sm:w-[25px] sm:h-[25px]"
                      />
                    </h1>
                  </FadeInBox>
                </div>

              {/* Pair rows */}
              <div className="columns-2 gap-4 sm:gap-6">
                {rightProjects.map((project, index) => {
                  const slug = project.slug || project.id || `right-${index}`;
                  return (
                    <div key={slug} className="break-inside-avoid mb-4 md:mb-6">
                      <FadeInBox delay={0.2 + index * 0.1}>
                        <div className="project-item shadow-box group relative overflow-hidden h-full">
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
                              <span className="bg-gradient-to-r from-[#00f7ff]/20 to-blue-500/10 border border-[#00f7ff]/40 text-[#00f7ff] px-6 py-2 rounded-full font-semibold tracking-wide shadow-[inset_0_0_20px_rgba(0,247,255,0.1)] backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 text-xs sm:text-base">
                                View
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between">
                            <div className="project-info">
                              <h1 className="text-sm sm:text-2xl">{project.title}</h1>
                              <p className="mt-2 text-gray-400 text-xs sm:text-base line-clamp-2">
                                {project.summary || project.description}
                              </p>
                              <div className="flex flex-wrap gap-1 sm:gap-2 mt-3 relative z-20 flex">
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
                                      className="bg-[#1a1a1a] text-gray-300 px-2 py-0.5 sm:px-3 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium border border-white/5"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                              </div>
                            </div>
                            <span className="project-btn scale-75 sm:scale-100 hidden sm:block">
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
          )}
        </div>
        </>
      )}
    </div>
  );
}
