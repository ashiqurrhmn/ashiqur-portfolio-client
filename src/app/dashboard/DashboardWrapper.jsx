"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Toaster } from "react-hot-toast";
import DashboardLockScreen from "./DashboardLockScreen";
import DashboardLoader from "./components/DashboardLoader";

export default function DashboardWrapper({ children, dbData }) {
  const [isAuth, setIsAuth] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    if (sessionStorage.getItem("dashboard_auth") === "true") {
      setIsAuth(true);
    }
  }, []);

  // Prevent hydration mismatch
  if (!mounted) return <DashboardLoader />;

  return (
    <div className="min-h-screen flex flex-col bg-[#0f0f0f]">
      {/* Dashboard Header */}
      <header className="w-full h-[80px] bg-[#0a0a0b] border-b border-white/10 flex items-center px-6 md:px-10 justify-between shrink-0">
        <div className="flex items-center gap-4">
          <Link 
            href="/"
            className="flex items-center gap-2 text-gray-400 hover:text-[#00f7ff] transition-colors font-medium"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
            Home
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-xl font-bold text-white tracking-wide hidden sm:block">
            Admin <span className="text-[#00f7ff]">Dashboard</span>
          </div>
          
          <div className="h-8 w-[1px] bg-white/10 hidden sm:block"></div>
          
          <div className="flex items-center gap-3">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white leading-tight">{dbData?.name || "Ashiqur Rahman"}</p>
              <p className="text-xs text-[#00f7ff] opacity-80">{dbData?.role || "Administrator"}</p>
            </div>
            <div className="relative w-10 h-10 rounded-full overflow-hidden border-2 border-[#00f7ff]/50 shadow-[0_0_10px_rgba(0,247,255,0.2)]">
              <Image src={dbData?.home_image || "/images/me.jpeg"} alt={dbData?.name || "Admin"} fill className="object-cover" />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 w-full relative">
        {isAuth ? (
          <>{children}</>
        ) : (
          <DashboardLockScreen 
            onUnlock={() => {
              sessionStorage.setItem("dashboard_auth", "true");
              setIsAuth(true);
            }} 
          />
        )}
      </main>
      <Toaster 
        position="bottom-right"
        toastOptions={{
          style: {
            background: '#1a1a1c',
            color: '#fff',
            border: '1px solid rgba(255,255,255,0.1)',
          },
        }} 
      />
    </div>
  );
}
