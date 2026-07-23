"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { portfolioData } from "@/lib/data";
import FadeInBox from "@/components/FadeInBox";

const ACCENT = "#00f7ff";

const SKILL_CATEGORIES = [
  { category: "Programming Languages" },
  { category: "Frontend" },
  { category: "Backend" },
  { category: "Computer Science" },
  { category: "Authentication & Security" },
  { category: "AI & Integration" },
  { category: "Tools" },
  { category: "Others" },
];

export default function Skills() {
  const [skillsData, setSkillsData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/skills`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            const mergedData = SKILL_CATEGORIES.map((cat) => {
              const dbCat = data.find((c) => c.category === cat.category);
              return { ...cat, items: dbCat ? dbCat.items : [] };
            });
            setSkillsData(mergedData);
          }
        }
      } catch (error) {
        console.error("Failed to fetch skills:", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSkills();
  }, []);

  const skills =
    skillsData.length > 0
      ? skillsData
      : portfolioData.cv.skills.length > 0
      ? portfolioData.cv.skills.map((s, i) => ({
          ...SKILL_CATEGORIES[i % SKILL_CATEGORIES.length],
          ...s,
        }))
      : [];

  // Only categories with items
  const filledCategories = skills.filter(
    (cat) => cat.items && cat.items.length > 0
  );

  // Total skill count
  const totalSkills = filledCategories.reduce(
    (sum, cat) => sum + cat.items.length,
    0
  );

  return (
    <section className="about-area" style={{ paddingTop: "80px" }}>
      {/* Page Header */}
      <FadeInBox delay={0.1}>
        <h1 className="section-heading mb-10">
          <Image src="/images/star-2.png" alt="Star" width={25} height={25} />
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
            My Skills
          </span>
          <Image src="/images/star-2.png" alt="Star" width={25} height={25} />
        </h1>
      </FadeInBox>

      {isLoading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-2 border-white/20 border-t-[#00f7ff] rounded-full animate-spin" />
        </div>
      ) : filledCategories.length === 0 ? (
        <FadeInBox delay={0.2}>
          <div className="shadow-box p-10 text-center">
            <Image src="/images/bg1.png" alt="BG" className="bg-img" width={600} height={400} />
            <p className="text-gray-400 text-lg">No skills data available yet.</p>
          </div>
        </FadeInBox>
      ) : (
        <>
          {/* Stats Row */}
          <FadeInBox delay={0.15}>
            <div className="flex gap-4 md:gap-6 mb-6">
              <div className="flex-1">
                <div className="about-client-box info-box shadow-box h-full flex flex-col justify-center">
                  <Image src="/images/bg1.png" alt="BG" className="bg-img" width={600} height={400} />
                  <div className="clients flex flex-row items-center gap-4 md:gap-6 justify-center text-center">
                    <div className="client-item">
                      <h1>{totalSkills}+</h1>
                      <p>Total<br />Skills</p>
                    </div>
                    <div className="client-item">
                      <h1>{filledCategories.length}</h1>
                      <p>Skill<br />Categories</p>
                    </div>
                    <div className="client-item">
                      <h1>
                        {Math.round(
                          filledCategories.reduce(
                            (sum, cat) =>
                              sum +
                              cat.items.reduce((s, i) => s + i.value, 0) /
                                cat.items.length,
                            0
                          ) / filledCategories.length
                        )}
                        %
                      </h1>
                      <p>Average<br />Proficiency</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </FadeInBox>

          {/* Skill Categories Bento Grid */}
          {filledCategories.map((cat, idx) => (
            <FadeInBox key={cat.category} delay={0.1 + idx * 0.08}>
              <div className="shadow-box mb-6 overflow-hidden">
                <Image src="/images/bg1.png" alt="BG" className="bg-img" width={600} height={400} />

                <div className="p-6 sm:p-8 relative" style={{ zIndex: 2 }}>
                  {/* Category Header */}
                  <div className="flex items-center gap-4 mb-6">
                    {/* Glowing dot */}
                    <div className="relative">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{
                          background: ACCENT,
                          boxShadow: `0 0 12px ${ACCENT}, 0 0 24px ${ACCENT}50`,
                        }}
                      />
                    </div>
                    <h2 className="text-lg sm:text-xl font-semibold text-white tracking-wide">
                      {cat.category}
                    </h2>
                    <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent" />
                    <span
                      className="text-xs font-medium px-3 py-1 rounded-full"
                      style={{
                        background: `${ACCENT}15`,
                        color: ACCENT,
                        border: `1px solid ${ACCENT}25`,
                      }}
                    >
                      {cat.items.length} {cat.items.length === 1 ? "skill" : "skills"}
                    </span>
                  </div>

                  {/* Skills as floating chips */}
                  <div className="flex flex-wrap gap-3">
                    {[...cat.items]
                      .sort((a, b) => b.value - a.value)
                      .map((item) => (
                        <div
                          key={item.name}
                          className="group relative"
                        >
                          <div
                            className="flex items-center gap-2.5 px-4 py-2.5 rounded-2xl border transition-all duration-300 cursor-default"
                            style={{
                              borderColor: `${ACCENT}15`,
                              background: `linear-gradient(135deg, ${ACCENT}08, transparent)`,
                            }}
                            onMouseEnter={(e) => {
                              e.currentTarget.style.borderColor = `${ACCENT}50`;
                              e.currentTarget.style.background = `linear-gradient(135deg, ${ACCENT}18, ${ACCENT}05)`;
                              e.currentTarget.style.boxShadow = `0 0 20px ${ACCENT}10`;
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.borderColor = `${ACCENT}15`;
                              e.currentTarget.style.background = `linear-gradient(135deg, ${ACCENT}08, transparent)`;
                              e.currentTarget.style.boxShadow = "none";
                            }}
                          >
                            {/* Tiny proficiency ring */}
                            <div className="relative w-7 h-7 flex-shrink-0">
                              <svg
                                className="w-7 h-7 -rotate-90"
                                viewBox="0 0 28 28"
                              >
                                <circle
                                  cx="14"
                                  cy="14"
                                  r="11"
                                  fill="none"
                                  stroke="rgba(255,255,255,0.06)"
                                  strokeWidth="2.5"
                                />
                                <circle
                                  cx="14"
                                  cy="14"
                                  r="11"
                                  fill="none"
                                  stroke={ACCENT}
                                  strokeWidth="2.5"
                                  strokeDasharray={`${
                                    (item.value / 100) * 2 * Math.PI * 11
                                  } ${2 * Math.PI * 11}`}
                                  strokeLinecap="round"
                                  className="transition-all duration-700"
                                  style={{
                                    filter: `drop-shadow(0 0 3px ${ACCENT}60)`,
                                  }}
                                />
                              </svg>
                              <span
                                className="absolute inset-0 flex items-center justify-center text-[8px] font-bold"
                                style={{ color: ACCENT }}
                              >
                                {item.value}
                              </span>
                            </div>

                            <span className="text-sm text-gray-300 font-medium group-hover:text-white transition-colors duration-300">
                              {item.name}
                            </span>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </FadeInBox>
          ))}
        </>
      )}
    </section>
  );
}
