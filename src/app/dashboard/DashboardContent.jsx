"use client";

import { useState } from "react";
import PersonalInfoForm from "./components/PersonalInfoForm";
import ProjectsManager from "./components/ProjectsManager";
import SkillsManager from "./components/SkillsManager";
import ResumeManager from "./components/ResumeManager";
import ServicesManager from "./components/ServicesManager";
import MessagesManager from "./components/MessagesManager";
import Sidebar from "./components/Sidebar";
import { portfolioData } from "../../lib/data";

export default function DashboardContent({ dbData }) {
  const [activeTab, setActiveTab] = useState("personal");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="relative flex flex-col md:flex-row h-[calc(100vh-80px)] w-full bg-[#111113]/50 border-t border-white/5 overflow-hidden backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.5)]">
      
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-[#0a0a0b] z-20 shadow-md">
        <h2 className="text-white font-bold tracking-wider uppercase text-sm">Dashboard Overview</h2>
        <button 
          onClick={() => setIsSidebarOpen(true)}
          className="text-[#00f7ff] p-2 bg-[#00f7ff]/10 rounded-lg border border-[#00f7ff]/20 hover:bg-[#00f7ff]/20 transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
        </button>
      </div>

      {/* Overlay for Mobile */}
      {isSidebarOpen && (
        <div 
          className="md:hidden absolute inset-0 bg-black/60 backdrop-blur-sm z-30"
          onClick={() => setIsSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar Wrapper */}
      <div className={`
        absolute md:static top-0 left-0 h-full z-40 transform transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
        md:translate-x-0
      `}>
        <Sidebar 
          activeTab={activeTab} 
          setActiveTab={(tab) => { 
            setActiveTab(tab); 
            setIsSidebarOpen(false); 
          }} 
          dbData={dbData} 
          onClose={() => setIsSidebarOpen(false)}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 p-4 md:p-8 overflow-y-auto h-full">
        <div className="max-w-screen-2xl mx-auto">
          {activeTab === "personal" && <PersonalInfoForm data={portfolioData} />}
          {activeTab === "projects" && <ProjectsManager projects={portfolioData.featuredProjects} />}
          {activeTab === "skills" && <SkillsManager skills={portfolioData.cv.skills} />}
          {activeTab === "resume" && <ResumeManager />}
          {activeTab === "services" && <ServicesManager services={portfolioData.cv.services} />}
          {activeTab === "messages" && <MessagesManager />}
        </div>
      </div>
    </div>
  );
}
