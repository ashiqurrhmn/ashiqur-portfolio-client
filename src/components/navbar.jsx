"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { verifyDashboardPin } from "../app/actions";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Skills", path: "/skills" },
  { name: "Works", path: "/works" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState("");
  const [pinError, setPinError] = useState("");
  const [isVerifying, setIsVerifying] = useState(false);

  useEffect(() => {
    // Whenever the route changes, if we are NOT on the dashboard, completely destroy the session
    if (!pathname.startsWith("/dashboard")) {
      sessionStorage.removeItem("dashboard_auth");
    }
  }, [pathname]);

  const handleDashboardClick = (e) => {
    e.preventDefault();
    setIsOpen(false);

    if (sessionStorage.getItem("dashboard_auth") === "true") {
      router.push("/dashboard");
    } else {
      setIsPinModalOpen(true);
      setPinInput("");
      setPinError("");
    }
  };

  const submitPin = async (e) => {
    e.preventDefault();
    setIsVerifying(true);
    setPinError("");

    const isValid = await verifyDashboardPin(pinInput);

    setIsVerifying(false);
    if (isValid) {
      sessionStorage.setItem("dashboard_auth", "true");
      setIsPinModalOpen(false);
      router.push("/dashboard");
    } else {
      setPinError("Invalid PIN");
    }
  };

  return (
    <header className="header-area">
      <div className="max-w-[1170px] mx-auto px-4 sm:px-5">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="logo">
            <Image
              src="/assets/logo2.png"
              alt="Logo"
              width={160}
              height={40}
              priority
            />
          </Link>

          {/* Desktop Nav */}
          <nav className={`navbar ${isOpen ? "active" : ""}`}>
            <ul className="menu">
              {navLinks.map((link) => (
                <li
                  key={link.name}
                  className={pathname === link.path ? "active" : ""}
                >
                  <Link href={link.path} onClick={() => setIsOpen(false)}>
                    {link.name}
                  </Link>
                </li>
              ))}
              <li className={pathname === "/dashboard" ? "active" : "hidden"}>
                <a href="#" onClick={handleDashboardClick}>
                  Dashboard
                </a>
              </li>
              <li
                className={`mobile-resume-item ${
                  pathname === "/cv" ? "active" : ""
                }`}
              >
                <Link href="/cv" onClick={() => setIsOpen(false)}>
                  My Resume
                </Link>
              </li>
            </ul>
          </nav>

          {/* Desktop Resume Button */}
          <Link href="/cv" className="theme-btn desktop-resume-link">
            My Resume
          </Link>

          {/* Mobile Hamburger */}
          <div
            className={`show-menu flex md:hidden ${isOpen ? "active" : ""}`}
            onClick={() => setIsOpen(!isOpen)}
            style={{ cursor: "pointer" }}
          >
            <span></span>
            <span></span>
            <span></span>
          </div>
        </div>
      </div>

      {/* PIN Modal */}
      {isPinModalOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md p-4 transition-all duration-300">
          <div className="relative bg-[#0f0f0f] border border-white/10 p-10 rounded-[30px] max-w-md w-full shadow-[0_0_50px_rgba(0,247,255,0.1)] flex flex-col items-center overflow-hidden">
            {/* Decorative background glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[200px] h-[100px] bg-[#00f7ff] opacity-20 blur-[60px] pointer-events-none"></div>

            <button
              onClick={() => setIsPinModalOpen(false)}
              className="absolute top-5 right-5 text-gray-500 hover:text-white cursor-pointer transition-colors"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            {/* Lock Icon */}
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#00f7ff]/20 to-transparent flex items-center justify-center border border-[#00f7ff]/30 mb-4 shadow-[0_0_20px_rgba(0,247,255,0.2)]">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#00f7ff"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
              </svg>
            </div>

            <h3 className="text-3xl font-bold text-white mb-2 tracking-tight">
              Access Restricted
            </h3>
            <p className="text-[#00f7ff] font-medium text-sm tracking-wide uppercase mb-8">
              Only Ashiqur Rahman knows the pin
            </p>

            <form
              onSubmit={submitPin}
              className="w-full flex flex-col gap-5 relative z-10"
            >
              <div className="relative">
                <input
                  type="password"
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  placeholder="••••"
                  className="w-full bg-[#1a1a1a] border border-white/5 rounded-2xl p-4 text-white text-center text-4xl tracking-[1em] focus:outline-none focus:border-[#00f7ff]/50 focus:shadow-[0_0_20px_rgba(0,247,255,0.15)] transition-all placeholder:text-gray-700 placeholder:tracking-normal"
                  autoFocus
                />
              </div>

              {pinError && (
                <p className="text-red-400 text-sm text-center animate-pulse">
                  {pinError}
                </p>
              )}

              <div className="relative w-full mt-2 group">
                <div className="absolute inset-0 bg-gradient-to-r from-[#00f7ff] to-[#00d2ff] rounded-[16px] blur-[12px] opacity-40 group-hover:opacity-70 transition-opacity duration-300 pointer-events-none"></div>
                <button
                  type="submit"
                  disabled={isVerifying}
                  className="relative w-full text-[#0f0f0f] font-bold py-4 text-lg rounded-[16px] cursor-pointer disabled:opacity-50 transition-all duration-300 hover:scale-[1.02]"
                  style={{
                    background: "linear-gradient(to right, #00f7ff, #00d2ff)",
                  }}
                >
                  {isVerifying ? "Verifying..." : "Unlock Dashboard"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
