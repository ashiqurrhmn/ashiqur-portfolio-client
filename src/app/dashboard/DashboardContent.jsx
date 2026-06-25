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

  return (
    <div className="flex flex-col md:flex-row h-[calc(100vh-80px)] w-full bg-[#111113]/50 border-t border-white/5 overflow-hidden backdrop-blur-md shadow-[0_0_30px_rgba(0,0,0,0.5)]">
      {/* Sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} dbData={dbData} />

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
