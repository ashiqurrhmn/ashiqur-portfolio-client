"use client";

import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { portfolioData } from "@/lib/data";
import ListEditor from "./ListEditor";
import { 
  FileText, 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Award, 
  Users, 
  Globe 
} from "lucide-react";

export default function ResumeManager() {
  const [activeTab, setActiveTab] = useState("document");
  const [cvData, setCvData] = useState(portfolioData.cv);
  
  // Document state
  const [isSaving, setIsSaving] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [resumeFile, setResumeFile] = useState(null);

  useEffect(() => {
    const fetchResume = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/resume`);
        if (res.ok) {
          const data = await res.json();
          if (Object.keys(data).length > 0) {
            setCvData(prev => ({ ...prev, ...data }));
          }
        }
      } catch (error) {
        console.error("Failed to fetch resume", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchResume();
  }, []);

  const tabs = [
    { id: "document", label: "Document", icon: FileText },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "bootcamp", label: "BootCamp", icon: Briefcase },
    { id: "codingProfiles", label: "Profiles", icon: Code2 },
    { id: "certificates", label: "Certificates", icon: Award },
    { id: "extraCurricular", label: "Extra Curr.", icon: Users },
    { id: "languages", label: "Languages", icon: Globe },
  ];

  const handleSaveData = async (field, newData) => {
    const updatedCvData = {
      ...cvData,
      [field]: newData
    };
    setCvData(updatedCvData);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/resume`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ [field]: newData })
      });
      if (res.ok) {
        toast.success(`Saved ${field} successfully!`);
      } else {
        toast.error(`Failed to save ${field}.`);
      }
    } catch (error) {
      console.error(error);
      toast.error("Error saving data.");
    }
  };

  const toBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = error => reject(error);
  });

  const handleSaveDocument = async (e) => {
    e.preventDefault();
    if (!resumeFile) return;

    setIsSaving(true);
    try {
      const base64File = await toBase64(resumeFile);
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/resume`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resume_file: base64File, resume_filename: resumeFile.name })
      });
      if (res.ok) {
        toast.success("Resume document updated successfully!");
      } else {
        toast.error("Failed to save resume document.");
      }
    } catch (error) {
      console.error(error);
      toast.error("Error saving document.");
    } finally {
      setIsSaving(false);
    }
  };

  if (isLoading) return <div className="p-8 text-white">Loading resume data...</div>;

  return (
    <div className="animate-in fade-in duration-500 h-full flex flex-col">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Manage Resume</h2>
          <p className="text-gray-400">Manage your downloadable document and CV data sections.</p>
        </div>
      </div>

      {/* Internal Tabs */}
      <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-8 pb-2 border-b border-white/5">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium transition-all whitespace-nowrap ${
                isActive
                  ? "bg-[#00f7ff]/10 text-[#00f7ff] border border-[#00f7ff]/20 shadow-[0_0_15px_rgba(0,247,255,0.1)]"
                  : "bg-transparent text-gray-400 border border-transparent hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon size={16} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="flex-1 overflow-y-auto pr-2">
        {activeTab === "document" && (
          <form onSubmit={handleSaveDocument} className="space-y-8">
            <div className="bg-[#1a1a1c] border border-white/5 rounded-2xl p-6">
              <div className="flex items-center gap-2 mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-gray-400" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>
                <span className="font-semibold text-white">Upload New Resume Document</span>
              </div>
              
              <div className="w-full h-64 border-2 border-dashed border-white/10 rounded-xl flex flex-col items-center justify-center hover:border-[#00f7ff]/50 transition-all cursor-pointer relative overflow-hidden group">
                <input
                  type="file"
                  name="resume_file"
                  accept=".pdf,.doc,.docx"
                  onChange={(e) => setResumeFile(e.target.files[0])}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                
                {resumeFile ? (
                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <div className="w-14 h-14 rounded-full bg-[#00f7ff]/10 flex items-center justify-center mb-4 border border-[#00f7ff]/30 shadow-[0_0_15px_rgba(0,247,255,0.2)]">
                      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00f7ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                    </div>
                    <h4 className="text-[#00f7ff] font-bold text-lg mb-1 truncate max-w-[250px]">{resumeFile.name}</h4>
                    <p className="text-gray-400 text-sm mb-4">Ready to upload</p>
                    <div className="px-4 py-1.5 bg-white/5 rounded-full text-white text-xs border border-white/10 opacity-0 group-hover:opacity-100 transition-opacity">Change File</div>
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center text-center p-4">
                    <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center mb-4 group-hover:bg-[#00f7ff]/10 transition-colors">
                      <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#00f7ff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" x2="12" y1="3" y2="15"/></svg>
                    </div>
                    <h4 className="text-white font-bold text-lg mb-1">Drag & drop your Resume</h4>
                    <p className="text-[#00f7ff]/80 text-sm mb-4">or click to browse</p>
                    <p className="text-gray-500 text-xs font-medium">PDF, DOC, DOCX — Max 5MB</p>
                  </div>
                )}
              </div>
            </div>

            <div className="pt-6 flex justify-end">
              <button
                type="submit"
                disabled={isSaving || !resumeFile}
                className="relative overflow-hidden group bg-gradient-to-r from-[#00f7ff] to-[#00d2ff] text-[#0f0f0f] font-bold px-8 py-3 rounded-xl transition-all duration-300 disabled:opacity-50"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                <span className="relative">{isSaving ? "Saving..." : "Save Resume"}</span>
              </button>
            </div>
          </form>
        )}

        {activeTab === "education" && (
          <ListEditor
            title="Education"
            subtitle="Manage your academic history."
            items={cvData.education}
            onSave={(newData) => handleSaveData('education', newData)}
            schema={[
              { name: "institution", label: "Institution", type: "text" },
              { name: "degree", label: "Degree", type: "text" },
              { name: "year", label: "Year / Duration", type: "text" },
              { name: "details", label: "Details (Subject / CGPA)", type: "textarea" },
            ]}
          />
        )}

        {activeTab === "bootcamp" && (
          <ListEditor
            title="BootCamp"
            subtitle="Manage your bootcamp and apprenticeship experiences."
            items={cvData.bootcamp}
            onSave={(newData) => handleSaveData('bootcamp', newData)}
            schema={[
              { name: "role", label: "Role", type: "text" },
              { name: "company", label: "Company", type: "text" },
              { name: "year", label: "Year / Duration", type: "text" },
              { name: "details", label: "Description", type: "textarea" },
            ]}
          />
        )}

        {activeTab === "codingProfiles" && (
          <ListEditor
            title="Coding Profiles"
            subtitle="Manage links to your competitive programming profiles."
            items={cvData.codingProfiles}
            onSave={(newData) => handleSaveData('codingProfiles', newData)}
            schema={[
              { name: "platform", label: "Platform Name", type: "text" },
              { name: "username", label: "Username / Handle", type: "text" },
              { name: "link", label: "Profile URL", type: "text" },
              { name: "description", label: "Achievements / Description", type: "textarea" },
            ]}
          />
        )}

        {activeTab === "certificates" && (
          <ListEditor
            title="My Certificates"
            subtitle="Manage your certifications and achievements."
            items={cvData.certificates}
            onSave={(newData) => handleSaveData('certificates', newData)}
            schema={[
              { name: "title", label: "Certificate Title", type: "text" },
              { name: "organization", label: "Issuing Organization", type: "text" },
              { name: "date", label: "Date / Year", type: "text" },
              { name: "image", label: "Certificate Image", type: "image" },
            ]}
          />
        )}

        {activeTab === "extraCurricular" && (
          <ListEditor
            title="Extra Curricular"
            subtitle="Manage your volunteering and club activities."
            items={cvData.extraCurricular}
            onSave={(newData) => handleSaveData('extraCurricular', newData)}
            schema={[
              { name: "title", label: "Role Title (e.g. VOLUNTEER)", type: "text" },
              { name: "organization", label: "Event / Organization", type: "text" },
              { name: "institution", label: "Institution", type: "text" },
              { name: "date", label: "Date / Year", type: "text" },
              { name: "description", label: "Description", type: "textarea" },
            ]}
          />
        )}

        {activeTab === "languages" && (
          <ListEditor
            title="Languages"
            subtitle="Manage languages you speak and your proficiency level."
            items={cvData.languages}
            onSave={(newData) => handleSaveData('languages', newData)}
            schema={[
              { name: "name", label: "Language Name", type: "text" },
              { name: "value", label: "Proficiency Percentage (0-100)", type: "number" },
            ]}
          />
        )}
      </div>
    </div>
  );
}
