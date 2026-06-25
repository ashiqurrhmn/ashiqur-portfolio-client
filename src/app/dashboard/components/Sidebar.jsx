import Image from "next/image";
import Link from "next/link";

export default function Sidebar({ activeTab, setActiveTab, dbData, onClose }) {
  const tabs = [
    { 
      id: "personal", 
      label: "Personal Info", 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg> 
    },
    { 
      id: "projects", 
      label: "Projects", 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z"/></svg> 
    },
    { 
      id: "skills", 
      label: "Manage Skills", 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg> 
    },
    { 
      id: "resume", 
      label: "Manage Resume", 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg> 
    },
    { 
      id: "services", 
      label: "Services", 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="14" x="2" y="7" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg> 
    },
    { 
      id: "messages", 
      label: "Messages", 
      icon: <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg> 
    },
  ];

  return (
    <div className="w-[280px] md:w-64 bg-[#0a0a0b] border-r border-white/5 flex flex-col h-full overflow-y-auto relative shadow-2xl md:shadow-none">
      
      {/* Mobile Close Button */}
      {onClose && (
        <button 
          onClick={onClose} 
          className="md:hidden absolute top-4 right-4 text-gray-500 hover:text-white bg-black/20 p-2 rounded-full transition-colors"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
        </button>
      )}

      <div className="p-6 border-b border-white/5 flex flex-col items-center gap-3">
        <div className="relative w-20 h-20 rounded-full overflow-hidden border-[3px] border-[#00f7ff]/50 shadow-[0_0_20px_rgba(0,247,255,0.15)] mt-4">
          <Image src={dbData?.home_image || "/images/me.jpeg"} alt={dbData?.name || "Ashiqur Rahman"} fill className="object-cover" />
        </div>
        <div className="text-center">
          <h2 className="text-lg font-bold text-white tracking-wide">
            {dbData?.name ? (
              dbData.name.split(" ").length > 1 ? (
                <>
                  {dbData.name.split(" ")[0]} <span className="text-[#00f7ff]">{dbData.name.split(" ").slice(1).join(" ")}</span>
                </>
              ) : (
                dbData.name
              )
            ) : (
              <>Ashiqur <span className="text-[#00f7ff]">Rahman</span></>
            )}
          </h2>
          <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest font-semibold">{dbData?.role || "Web Developer"}</p>
        </div>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 font-medium ${
                isActive
                  ? "bg-[#00f7ff]/10 text-[#00f7ff] shadow-[inset_0_0_20px_rgba(0,247,255,0.05)] border border-[#00f7ff]/20"
                  : "text-gray-400 hover:text-white hover:bg-white/5 border border-transparent"
              }`}
            >
              <span className="flex items-center justify-center">{tab.icon}</span>
              {tab.label}

              {isActive && (
                <span className="ml-auto w-1.5 h-1.5 rounded-full bg-[#00f7ff] shadow-[0_0_10px_#00f7ff]"></span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 mt-auto border-t border-white/5">
        <div className="bg-[#111113] border border-white/10 rounded-xl p-4 text-center">
          <p className="text-xs text-gray-500 mb-2">Portfolio Data Mode</p>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#00f7ff]/10 border border-[#00f7ff]/20 text-[#00f7ff] text-xs font-bold uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-[#00f7ff] animate-pulse"></span>
            Developer Mode
          </div>
        </div>
      </div>
    </div>
  );
}
