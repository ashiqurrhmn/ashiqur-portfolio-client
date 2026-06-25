"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import ConfirmModal from "./ConfirmModal";

const SKILL_CATEGORIES = [
  { category: "Programming Languages", color: "#3b82f6", gradient: "linear-gradient(to right, #3b82f6, #22d3ee)" },
  { category: "Frontend", color: "#ec4899", gradient: "linear-gradient(to right, #ec4899, #f43f5e)" },
  { category: "Backend", color: "#10b981", gradient: "linear-gradient(to right, #10b981, #14b8a6)" },
  { category: "Computer Science", color: "#06b6d4", gradient: "linear-gradient(to right, #06b6d4, #3b82f6)" },
  { category: "Authentication & Security", color: "#f97316", gradient: "linear-gradient(to right, #f97316, #ef4444)" },
  { category: "AI & Integration", color: "#a855f7", gradient: "linear-gradient(to right, #a855f7, #8b5cf6)" },
  { category: "Tools", color: "#6366f1", gradient: "linear-gradient(to right, #6366f1, #3b82f6)" },
  { category: "Others", color: "var(--cv-vegas-gold)", gradient: "linear-gradient(to right, var(--cv-vegas-gold), #f3a136)" },
];

export default function SkillsManager({ skills: initialSkills }) {
  const defaultData = SKILL_CATEGORIES.map(cat => ({ ...cat, items: [] }));
  const [skillsData, setSkillsData] = useState(defaultData);
  const [isEditingSkill, setIsEditingSkill] = useState(false);
  const [currentSkill, setCurrentSkill] = useState(null);
  const [activeCatIndex, setActiveCatIndex] = useState(0);
  const [skillToDelete, setSkillToDelete] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/skills`);
        if (res.ok) {
          const data = await res.json();
          if (data && data.length > 0) {
            // Merge DB data with SKILL_CATEGORIES to preserve colors
            const mergedData = SKILL_CATEGORIES.map(cat => {
              const dbCat = data.find(c => c.category === cat.category);
              return {
                ...cat,
                items: dbCat ? dbCat.items : []
              };
            });
            setSkillsData(mergedData);
          }
        }
      } catch (error) {
        console.error("Failed to fetch skills", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSkills();
  }, []);

  const saveToBackend = async (dataToSave) => {
    // Strip out colors and other UI properties
    const cleanData = dataToSave.map(cat => ({
      category: cat.category,
      items: cat.items
    }));
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/skills`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(cleanData)
      });
      if (!res.ok) {
        toast.error("Failed to sync with server.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Server connection error.");
    }
  };

  const handleEdit = (skillIndex, skill) => {
    setCurrentSkill({ ...skill, skillIndex });
    setIsEditingSkill(true);
  };

  const handleAdd = () => {
    setCurrentSkill({ name: "", value: 50, skillIndex: -1 });
    setIsEditingSkill(true);
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (!currentSkill) return;
    const newSkillsData = [...skillsData];
    
    if (currentSkill.skillIndex === -1) {
      // Add new
      newSkillsData[activeCatIndex].items.push({
        name: currentSkill.name,
        value: Number(currentSkill.value)
      });
    } else {
      // Edit existing
      newSkillsData[activeCatIndex].items[currentSkill.skillIndex] = {
        name: currentSkill.name,
        value: Number(currentSkill.value)
      };
    }
    
    setSkillsData(newSkillsData);
    setIsEditingSkill(false);
    setCurrentSkill(null);
    toast.success("Skill saved successfully!");
    saveToBackend(newSkillsData);
  };

  const handleDeleteConfirm = () => {
    if (skillToDelete === null) return;
    const newSkillsData = [...skillsData];
    newSkillsData[activeCatIndex].items.splice(skillToDelete, 1);
    setSkillsData(newSkillsData);
    toast.success("Skill deleted successfully!");
    setSkillToDelete(null);
    saveToBackend(newSkillsData);
  };

  if (isLoading) return <div className="p-8 text-white">Loading skills data...</div>;

  if (isEditingSkill) {
    return (
      <div className="animate-in slide-in-from-right-4 duration-300">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">
              {currentSkill?.skillIndex === -1 ? "Add New Skill" : "Edit Skill"}
            </h2>
            <p className="text-gray-400">Update your proficiency and skill details.</p>
          </div>
          <button 
            onClick={() => setIsEditingSkill(false)}
            className="px-4 py-2 rounded-xl border border-white/10 text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
          >
            Cancel
          </button>
        </div>

        <form onSubmit={handleSave} className="space-y-6 max-w-2xl">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Category</label>
            <input
              type="text"
              disabled
              value={skillsData[activeCatIndex].category}
              className="w-full bg-[#111113] border border-white/5 rounded-xl p-4 text-gray-400 cursor-not-allowed"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Skill Name</label>
            <input
              type="text"
              required
              value={currentSkill?.name || ""}
              onChange={(e) => setCurrentSkill({...currentSkill, name: e.target.value})}
              placeholder="e.g. Next.js"
              className="w-full bg-[#1a1a1c] border border-white/5 rounded-xl p-4 text-white focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_15px_rgba(0,247,255,0.1)] transition-all"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-300 ml-1">Proficiency Value (%)</label>
            <div className="flex items-center gap-4">
              <input
                type="range"
                min="0"
                max="100"
                required
                value={currentSkill?.value || 50}
                onChange={(e) => setCurrentSkill({...currentSkill, value: e.target.value})}
                className="w-full h-2 bg-[#111113] rounded-lg appearance-none cursor-pointer accent-[#00f7ff]"
              />
              <span className="text-white font-bold w-12 text-right">{currentSkill?.value || 50}%</span>
            </div>
          </div>

          <div className="pt-6 flex justify-end">
            <button
              type="submit"
              className="relative overflow-hidden group bg-gradient-to-r from-[#00f7ff] to-[#00d2ff] text-[#0f0f0f] font-bold px-8 py-3 rounded-xl transition-all duration-300"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              <span className="relative">Save Skill</span>
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Skills Manager</h2>
          <p className="text-gray-400">Manage your technical proficiencies and tools.</p>
        </div>
        <button 
          onClick={handleAdd}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#00f7ff]/10 text-[#00f7ff] border border-[#00f7ff]/20 hover:bg-[#00f7ff]/20 transition-colors shadow-[0_0_15px_rgba(0,247,255,0.15)]"
        >
          <span className="text-xl leading-none">+</span> Add Skill
        </button>
      </div>

      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-6 pb-2 border-b border-white/5">
        {skillsData.map((category, idx) => {
          const isActive = activeCatIndex === idx;
          return (
            <button
              key={category.category}
              onClick={() => setActiveCatIndex(idx)}
              className={`px-5 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap ${
                isActive
                  ? "bg-[#00f7ff]/10 text-[#00f7ff] border border-[#00f7ff]/20 shadow-[0_0_15px_rgba(0,247,255,0.1)]"
                  : "bg-transparent text-gray-400 border border-transparent hover:bg-white/5 hover:text-white"
              }`}
            >
              {category.category}
            </button>
          );
        })}
      </div>

      <div className="space-y-8">
        {skillsData[activeCatIndex] && (
          <div className="bg-[#1a1a1c] border border-white/5 rounded-2xl overflow-hidden">
            <div 
              className="px-6 py-4 border-b border-white/5 flex items-center gap-3"
              style={{ background: `linear-gradient(to right, ${skillsData[activeCatIndex].color}15, transparent)` }}
            >
              <div className="w-3 h-3 rounded-full" style={{ background: skillsData[activeCatIndex].color, boxShadow: `0 0 10px ${skillsData[activeCatIndex].color}` }}></div>
              <h3 className="text-xl font-bold text-white">{skillsData[activeCatIndex].category}</h3>
            </div>
            
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              {skillsData[activeCatIndex].items.length === 0 && (
                <div className="col-span-1 md:col-span-2 text-center py-10 bg-white/5 rounded-xl border border-white/5 border-dashed">
                  <p className="text-gray-400">No skills found in this category. Click "Add Skill" to add one.</p>
                </div>
              )}
              {skillsData[activeCatIndex].items.map((skill, skillIndex) => (
                <div key={skill.name} className="flex items-center justify-between p-4 bg-[#111113] rounded-xl border border-white/5 hover:border-white/10 transition-all">
                  <div className="flex-1 pr-4">
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-200 font-medium">{skill.name}</span>
                      <span className="text-[#00f7ff] font-bold">{skill.value}%</span>
                    </div>
                    <div className="w-full bg-[#0a0a0b] rounded-full h-1.5">
                      <div 
                        className="h-1.5 rounded-full" 
                        style={{ width: `${skill.value}%`, background: skillsData[activeCatIndex].gradient || skillsData[activeCatIndex].color }}
                      ></div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => handleEdit(skillIndex, skill)}
                      className="p-2 rounded-lg text-gray-400 hover:text-[#00f7ff] hover:bg-[#00f7ff]/10 transition-colors"
                      title="Edit"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/><path d="m15 5 4 4"/></svg>
                    </button>
                    <button 
                      onClick={() => setSkillToDelete(skillIndex)}
                      className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                      title="Delete"
                    >
                      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"/><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"/><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"/><line x1="10" x2="10" y1="11" y2="17"/><line x1="14" x2="14" y1="11" y2="17"/></svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <ConfirmModal
        isOpen={skillToDelete !== null}
        title="Delete Skill"
        message="Are you sure you want to delete this skill? This action cannot be undone."
        onConfirm={handleDeleteConfirm}
        onCancel={() => setSkillToDelete(null)}
      />
    </div>
  );
}
