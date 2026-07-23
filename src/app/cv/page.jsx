"use client";
import { createPortal } from "react-dom";

import { useState, useEffect } from "react";

import Link from "next/link";
import {
  Mail,
  Phone,
  Calendar,
  MapPin,
  ChevronDown,
  Briefcase,
  GraduationCap,
  Camera,
  Users,
  Code2,
  Download,
  X,
  Eye,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { portfolioData } from "@/lib/data";
import FadeInBox from "@/components/FadeInBox";
import CvSkeleton from "./components/CvSkeleton";

const serviceIcons = {
  flutter: FlutterIcon,
  laravel: LaravelIcon,
  programming: ProgrammingIcon,
};

export default function CvPage() {
  const [dbData, setDbData] = useState({});
  const [resumeData, setResumeData] = useState({});
  const [skillsData, setSkillsData] = useState(null);
  const [servicesData, setServicesData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [infoRes, resumeRes, skillsRes, servicesRes] = await Promise.all([
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/personal-info`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/resume`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/skills`),
          fetch(`${process.env.NEXT_PUBLIC_API_URL}/services`),
        ]);

        if (infoRes.ok) setDbData(await infoRes.json());
        if (resumeRes.ok) setResumeData(await resumeRes.json());
        if (skillsRes.ok) setSkillsData(await skillsRes.json());
        if (servicesRes.ok) setServicesData(await servicesRes.json());
      } catch (err) {
        console.error("Failed to fetch CV data", err);
      } finally {
        setIsLoading(false);
      }
    };
    fetchData();
  }, []);

  const pData = portfolioData;
  const name = dbData.name || pData.name;
  const email = dbData.email || pData.contact.email;
  const phone = dbData.phone || pData.contact.phone;
  const location = dbData.location || pData.contact.location;

  // Format birthday from YYYY-MM-DD to Month DD, YYYY
  let birthday = pData.cv.birthday;
  if (dbData.birthday) {
    const d = new Date(dbData.birthday);
    if (!isNaN(d.getTime())) {
      birthday = d.toLocaleDateString("en-US", {
        month: "long",
        day: "numeric",
        year: "numeric",
      });
    } else {
      birthday = dbData.birthday; // fallback
    }
  }

  const titles = dbData.role ? [dbData.role] : pData.cv.titles;
  const home_image = dbData.home_image || "/profile_pic.jpg";
  const about_short = dbData.description_short;
  const about = dbData.description_long
    ? [dbData.description_long]
    : pData.cv.about;
  const github = dbData.social_github || pData.socials.github;
  const linkedin = dbData.social_linkedin || pData.socials.linkedin;
  const twitter = dbData.social_twitter || pData.socials.twitter;

  const education = resumeData.education || pData.cv.education;
  const bootcamp = resumeData.bootcamp || pData.cv.bootcamp;
  const skills =
    skillsData && skillsData.length > 0 ? skillsData : pData.cv.skills;
  const codingProfiles = resumeData.codingProfiles || pData.cv.codingProfiles;
  const certificates = resumeData.certificates || pData.cv.certificates;
  const extraCurricular =
    resumeData.extraCurricular || pData.cv.extraCurricular;
  const languages = resumeData.languages || pData.cv.languages;
  const services =
    servicesData && servicesData.length > 0 ? servicesData : pData.cv.services;

  const cv = {
    ...pData.cv,
    birthday,
    titles,
    about_short,
    about,
    education,
    bootcamp,
    skills,
    codingProfiles,
    certificates,
    extraCurricular,
    languages,
    services,
  };
  const contact = { ...pData.contact, email, phone, location };
  const socials = { ...pData.socials, github, linkedin, twitter };

  // sidebar "Show Contacts" toggle (mobile collapse behaviour)
  const [contactsOpen, setContactsOpen] = useState(false);
  // internal CV tabs — only About & Resume are in-page articles
  const [activeTab, setActiveTab] = useState("about");
  const [selectedCertificate, setSelectedCertificate] = useState(null);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleViewResume = () => {
    const dataUrl = resumeData.resume_file;
    if (dataUrl && dataUrl.startsWith("data:")) {
      try {
        const arr = dataUrl.split(",");
        const mime = arr[0].match(/:(.*?);/)[1];
        const bstr = atob(arr[1]);
        let n = bstr.length;
        const u8arr = new Uint8Array(n);
        while (n--) {
          u8arr[n] = bstr.charCodeAt(n);
        }
        const blob = new Blob([u8arr], { type: mime });
        const url = URL.createObjectURL(blob);
        window.open(url, "_blank");
      } catch (err) {
        console.error("Failed to parse base64 resume", err);
        window.open(dataUrl, "_blank");
      }
    } else {
      window.open(dataUrl || "/documents/Ashiqur_Resume.pdf", "_blank");
    }
    setIsResumeModalOpen(false);
  };

  if (isLoading) {
    return <CvSkeleton />;
  }

  return (
    <main className="cv-page">
      {/* ============ SIDEBAR ============ */}
      <FadeInBox delay={0.1} className="w-full xl:w-max">
        <aside className={`sidebar ${contactsOpen ? "active" : ""}`}>
          <div className="sidebar-info">
            <figure className="relative shrink-0 flex items-center justify-center w-24 h-24 xl:w-40 xl:h-40 rounded-full p-[3px] bg-gradient-to-br from-[var(--cv-vegas-gold)] via-white/5 to-transparent group">
              {/* Inner background to create a thin gradient border effect */}
              <div className="absolute inset-[3px] bg-[#111113] rounded-full z-0"></div>
              {/* Image */}
              <img
                src={home_image}
                alt={name}
                className="w-full h-full object-cover rounded-full relative z-10 transition-transform duration-700 group-hover:scale-105"
              />
              {/* Decorative outer ring */}
              <div className="absolute -inset-2 border border-[var(--cv-vegas-gold)]/20 rounded-full scale-95 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-all duration-700 ease-out z-0"></div>
            </figure>

            {/* Premium Name & Titles */}
            <div className="flex flex-col xl:items-center text-left xl:text-center w-full z-10">
              <h1
                className="text-xl xl:text-[28px] font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-200 via-gray-400 to-gray-600 mb-2 xl:mb-5 tracking-tight drop-shadow-md"
                title={name}
              >
                {name}
              </h1>
              <div className="flex flex-col xl:flex-row flex-wrap xl:justify-center gap-2 xl:gap-3">
                {cv.titles.map((t) => (
                  <div
                    key={t}
                    className="relative group px-4 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md shadow-inner overflow-hidden"
                  >
                    {/* Glassy hover shine effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-[var(--cv-vegas-gold)]/0 via-[var(--cv-vegas-gold)]/10 to-[var(--cv-vegas-gold)]/0 opacity-0 group-hover:opacity-100 group-hover:translate-x-full transition-all duration-700 transform -translate-x-full skew-x-12"></div>

                    <span className="relative text-[10px] xl:text-[11px] uppercase tracking-[0.2em] text-[var(--cv-vegas-gold)] font-bold">
                      {t}
                    </span>
                  </div>
                ))}
              </div>

              {/* Resume Dropdown Button */}
              <div className="relative mt-6 w-full xl:w-auto flex flex-col items-center">
                {/* Pulsing Glowing Shadow */}

                <button
                  onClick={() => setIsResumeModalOpen(true)}
                  className="bg-gradient-to-r from-[#00f7ff] to-[#00d2ff] text-[#0f0f0f] font-bold px-8 py-3 rounded-[16px] animate-pulse hover:animate-none shadow-[0_0_20px_rgba(0,247,255,0.5)] cursor-pointer w-full xl:w-auto text-center transition-all duration-300"
                >
                  Download Resume
                </button>
              </div>
            </div>

            <button
              className="info_more-btn"
              onClick={() => setContactsOpen((v) => !v)}
              aria-expanded={contactsOpen}
              aria-label={
                contactsOpen ? "Hide contact details" : "Show contact details"
              }
            >
              <span>Show Contacts</span>
              <ChevronDown />
            </button>
          </div>

          <div className="sidebar-info_more">
            <div className="separator" />

            <ul className="contacts-list">
              <li className="contact-item">
                <div className="icon-box">
                  <Mail />
                </div>
                <div className="contact-info">
                  <p className="contact-title">Email</p>
                  <a href={`mailto:${contact.email}`} className="contact-link">
                    {contact.email}
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="icon-box">
                  <Phone />
                </div>
                <div className="contact-info">
                  <p className="contact-title">Phone</p>
                  <a href={`tel:${contact.phone}`} className="contact-link">
                    {contact.phone}
                  </a>
                </div>
              </li>

              <li className="contact-item">
                <div className="icon-box">
                  <Calendar />
                </div>
                <div className="contact-info">
                  <p className="contact-title">Birthday</p>
                  <time>{cv.birthday}</time>
                </div>
              </li>

              <li className="contact-item">
                <div className="icon-box">
                  <MapPin />
                </div>
                <div className="contact-info">
                  <p className="contact-title">Location</p>
                  <address>{contact.location}</address>
                </div>
              </li>
            </ul>

            <div className="separator" />

            <ul className="social-list">
              <li className="social-item">
                <a
                  href={socials.github}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                >
                  <GitHubIcon />
                </a>
              </li>
              <li className="social-item">
                <a
                  href={socials.linkedin}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                >
                  <LinkedInIcon />
                </a>
              </li>
              <li className="social-item">
                <a
                  href={socials.twitter}
                  className="social-link"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Twitter"
                >
                  <TwitterIcon />
                </a>
              </li>
            </ul>
          </div>
        </aside>
      </FadeInBox>

      {/* ============ MAIN CONTENT ============ */}
      <div className="main-content">
        {/* ===== CV Navbar ===== */}
        <FadeInBox delay={0.1} className="relative z-10">
          <nav className="cv-navbar">
            <ul className="navbar-list">
              <li className="navbar-item">
                <button
                  className={`navbar-link ${activeTab === "about" ? "active" : ""}`}
                  onClick={() => setActiveTab("about")}
                >
                  About
                </button>
              </li>

              <li className="navbar-item">
                <button
                  className={`navbar-link ${activeTab === "resume" ? "active" : ""}`}
                  onClick={() => setActiveTab("resume")}
                >
                  Resume
                </button>
              </li>

              {/* Projects → Works page */}
              <li className="navbar-item">
                <Link href="/works" className="navbar-link">
                  Projects
                </Link>
              </li>

              {/* Contact → Contact page */}
              <li className="navbar-item">
                <Link href="/contact" className="navbar-link">
                  Contact
                </Link>
              </li>

              {/* Portfolio → Home page */}
              <li className="navbar-item">
                <Link href="/" className="portfolio-link">
                  Portfolio
                </Link>
              </li>
            </ul>
          </nav>
        </FadeInBox>

        {/* ===== ABOUT ARTICLE ===== */}
        <article className={`about ${activeTab === "about" ? "active" : ""}`}>
          <FadeInBox delay={0.2}>
            <header>
              <h2 className="h2 article-title">About me</h2>
            </header>

            <section className="about-text">
              {cv.about_short && (
                <p className="text-xl font-medium text-gray-200 mb-6 leading-relaxed text-left">
                  {cv.about_short}
                </p>
              )}
            </section>
          </FadeInBox>

          <FadeInBox delay={0.3}>
            <section className="service">
              <h3 className="h3 service-title">What i&apos;m doing</h3>
              <ul className="service-list !grid-cols-1">
                {cv.services.map((s) => {
                  const Icon =
                    serviceIcons[s.icon] ||
                    LucideIcons[s.icon] ||
                    ProgrammingIcon;
                  return (
                    <li className="service-item" key={s.title}>
                      <div className="service-icon-box flex justify-center md:justify-start">
                        <Icon size={34} className="text-[#00f7ff]" />
                      </div>
                      <div className="service-content-box text-center md:text-left">
                        <h4 className="h4 service-item-title text-center md:text-left">
                          {s.title}
                        </h4>
                        <p className="service-item-text text-center md:text-left">
                          {s.text}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          </FadeInBox>
        </article>

        {/* ===== RESUME ARTICLE ===== */}
        <article className={`resume ${activeTab === "resume" ? "active" : ""}`}>
          <FadeInBox delay={0.2}>
            <header>
              <h2 className="h2 article-title">Resume</h2>
            </header>
          </FadeInBox>

          {/* Education */}
          <FadeInBox delay={0.3}>
            <section className="timeline">
              <div className="title-wrapper">
                <div className="icon-box">
                  <GraduationCap />
                </div>
                <h3 className="h3">Education</h3>
              </div>
              <ol className="timeline-list">
                {cv.education.map((edu, i) => (
                  <li className="timeline-item" key={i}>
                    <h4 className="h4 timeline-item-title">
                      {edu.institution}
                    </h4>
                    <span>{edu.degree}</span>
                    <span>{edu.year || edu.period}</span>
                    <p className="timeline-text">{edu.details}</p>
                  </li>
                ))}
              </ol>
            </section>
          </FadeInBox>

          {/* BootCamp */}
          <FadeInBox delay={0.4}>
            <section className="timeline">
              <div className="title-wrapper">
                <div className="icon-box">
                  <Briefcase />
                </div>
                <h3 className="h3">BootCamp</h3>
              </div>
              <ol className="timeline-list">
                {cv.bootcamp.map((exp, i) => (
                  <li className="timeline-item" key={i}>
                    <h4 className="h4 timeline-item-title">{exp.role}</h4>
                    {exp.company && (
                      <p className="text-[#00f7ff] font-semibold text-sm mb-1">
                        {exp.company}
                      </p>
                    )}
                    <span>{exp.year}</span>
                    <p className="timeline-text">{exp.details}</p>
                  </li>
                ))}
              </ol>
            </section>
          </FadeInBox>

          {/* Skills */}
          <FadeInBox delay={0.5}>
            <section className="skill">
              <h3 className="h3 skills-title mb-8">My skills</h3>
              <div className="skills-list content-card p-6 lg:p-10 border border-white/5 bg-[#111113] shadow-xl rounded-3xl">
                {cv.skills.map((skillGroup, idx) => (
                  <div className="mb-12 last:mb-0" key={idx}>
                    {/* Category Header */}
                    <div className="flex items-center gap-4 mb-8">
                      <div className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white/10 shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]">
                        <div className="w-2.5 h-2.5 rounded-full bg-[var(--cv-vegas-gold)]"></div>
                      </div>
                      <h4 className="text-white text-lg font-semibold tracking-wider">
                        {skillGroup.category}
                      </h4>
                      <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 via-white/5 to-transparent"></div>
                    </div>

                    {/* Skills Grid */}
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                      {[...skillGroup.items]
                        .sort((a, b) => b.value - a.value)
                        .map((item, i) => (
                          <li className="!mb-0 group" key={item.name}>
                            <div className="flex items-center justify-between mb-3">
                              <h5 className="text-gray-300 text-[15px] font-medium transition-colors duration-300 group-hover:text-white">
                                {item.name}
                              </h5>
                              <data
                                className="text-[var(--cv-vegas-gold)]/90 text-sm font-semibold tracking-wide transition-colors duration-300 group-hover:text-[var(--cv-vegas-gold)]"
                                value={item.value}
                              >
                                {item.value}%
                              </data>
                            </div>
                            <div className="w-full bg-black/40 rounded-full h-[6px] shadow-inner relative border border-white/5 overflow-hidden">
                              <div
                                className="h-full rounded-full relative transition-all duration-1000 ease-out"
                                style={{
                                  width: `${item.value}%`,
                                  background: `linear-gradient(90deg, rgba(255,255,255,0.05) 0%, var(--cv-vegas-gold) 100%)`,
                                  boxShadow: `0 0 10px var(--cv-vegas-gold)`,
                                }}
                              >
                                <div className="absolute right-0 top-0 bottom-0 w-6 bg-white/40 rounded-full blur-[2px]"></div>
                              </div>
                            </div>
                          </li>
                        ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </FadeInBox>

          {/* Coding Profiles */}
          <FadeInBox delay={0.6}>
            <section className="coding-profiles mt-12">
              <div className="flex items-center gap-4 mb-8">
                <h3 className="h3 skills-title !mb-0">Coding Profiles</h3>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cv.codingProfiles?.map((item, idx) => (
                  <a
                    key={idx}
                    href={item.link}
                    target="_blank"
                    rel="noreferrer"
                    className="relative skills-list content-card p-6 md:p-8 rounded-3xl shadow-xl transition-transform duration-300 hover:-translate-y-1 block cursor-pointer"
                  >
                    <div className="absolute top-6 right-6 text-[var(--cv-vegas-gold)] opacity-80 drop-shadow-md">
                      <Code2 size={28} strokeWidth={1.5} />
                    </div>
                    <h4 className="text-lg font-bold tracking-wide pr-12">
                      {item.platform}
                    </h4>
                    <p className="text-[var(--cv-vegas-gold)] text-base font-semibold mt-2 drop-shadow-[0_0_8px_rgba(255,215,0,0.3)]">
                      {item.username}
                    </p>
                    <p className="text-gray-400 text-sm leading-relaxed mt-5">
                      {item.description}
                    </p>
                  </a>
                ))}
              </div>
            </section>
          </FadeInBox>

          {/* Certificates */}
          <FadeInBox delay={0.7}>
            <section className="certificates mt-12">
              <div className="flex items-center gap-4 mb-8">
                <h3 className="h3 skills-title !mb-0">My Certificates</h3>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cv.certificates?.map((cert, idx) => (
                  <div
                    key={idx}
                    className="group cursor-pointer"
                    onClick={() => setSelectedCertificate(cert.image)}
                  >
                    <div className="project-item shadow-box h-full">
                      <img src="/images/bg1.png" alt="BG" className="bg-img" />
                      <div className="project-img relative overflow-hidden">
                        <img
                          className="main-img transition-transform duration-500 group-hover:scale-105"
                          src={cert.image}
                          alt={cert.title}
                        />
                        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setSelectedCertificate(cert.image);
                            }}
                            className="bg-gradient-to-r from-[#00f7ff]/20 to-blue-500/10 border border-[#00f7ff]/40 text-[#00f7ff] px-6 py-2 rounded-full font-semibold tracking-wide shadow-[inset_0_0_20px_rgba(0,247,255,0.1)] backdrop-blur-sm transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
                          >
                            View
                          </button>
                        </div>
                      </div>
                      <div className="flex items-center justify-between mt-4">
                        <div className="project-info">
                          <p className="text-gray-400 text-xs mb-1">
                            {cert.organization} • {cert.date}
                          </p>
                          <h1>{cert.title}</h1>
                        </div>
                        <span className="project-btn">
                          <img src="/images/icon.svg" alt="Button" />
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </FadeInBox>

          {/* Extra Curricular */}
          <FadeInBox delay={0.8}>
            <section className="extra-curricular mt-12">
              <div className="flex items-center gap-4 mb-8">
                <h3 className="h3 skills-title !mb-0">Extra Curricular</h3>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {cv.extraCurricular?.map((item, idx) => (
                  <div
                    key={idx}
                    className="relative skills-list content-card p-6 md:p-8 rounded-3xl shadow-xl transition-transform duration-300 hover:-translate-y-1"
                  >
                    <div className="absolute top-6 right-6 text-[var(--cv-vegas-gold)] opacity-80 drop-shadow-md">
                      {item.title === "PHOTOGRAPHER" ? (
                        <Camera size={28} strokeWidth={1.5} />
                      ) : (
                        <Users size={28} strokeWidth={1.5} />
                      )}
                    </div>
                    <h4 className="text-lg font-bold tracking-wide pr-12">
                      {item.title}
                    </h4>
                    <p className="text-base text-[#00f7ff] font-semibold mt-2 drop-shadow-[0_0_8px_rgba(67,202,255,0.3)]">
                      {item.organization}
                    </p>
                    <div className="text-gray-500 text-sm mt-4 space-y-1">
                      <p>{item.institution}</p>
                      <p>{item.date}</p>
                    </div>
                    <p className="text-gray-400 text-sm leading-relaxed mt-5">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          </FadeInBox>

          {/* Languages */}
          <FadeInBox delay={0.9}>
            <section className="languages mt-12">
              <div className="flex items-center gap-4 mb-8">
                <h3 className="h3 skills-title !mb-0">Languages</h3>
                <div className="flex-1 h-[1px] bg-gradient-to-r from-white/10 to-transparent"></div>
              </div>
              <div className="skills-list content-card">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                  {cv.languages?.map((item, i) => (
                    <li className="!mb-0 group" key={item.name}>
                      <div className="flex items-center justify-between mb-3">
                        <h5 className="text-gray-300 text-[15px] font-medium transition-colors duration-300 group-hover:text-white">
                          {item.name}
                        </h5>
                        <data
                          className="text-[var(--cv-vegas-gold)]/80 text-sm font-semibold tracking-wide transition-colors duration-300 group-hover:text-[var(--cv-vegas-gold)]"
                          value={item.value}
                        >
                          {item.value}%
                        </data>
                      </div>
                      <div className="w-full bg-black/40 rounded-full h-[6px] shadow-inner relative border border-white/5 overflow-hidden">
                        <div
                          className="h-full rounded-full relative transition-all duration-1000 ease-out"
                          style={{
                            width: `${item.value}%`,
                            background: `linear-gradient(90deg, rgba(255,255,255,0.05) 0%, var(--cv-vegas-gold) 100%)`,
                            boxShadow: `0 0 10px var(--cv-vegas-gold)`,
                          }}
                        >
                          <div className="absolute right-0 top-0 bottom-0 w-6 bg-white/40 rounded-full blur-[2px]"></div>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </FadeInBox>
        </article>
      </div>

      {/* CERTIFICATE MODAL */}
      {mounted &&
        selectedCertificate &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-8"
            style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
              onClick={() => setSelectedCertificate(null)}
            ></div>
            <div className="relative bg-[#0a0a0b]/95 border border-[#00f7ff]/20 p-2 rounded-3xl max-w-5xl w-auto max-h-[90vh] flex flex-col shadow-[0_0_50px_rgba(0,247,255,0.1)] opacity-100 scale-100 transform transition-all">
              <button
                onClick={() => setSelectedCertificate(null)}
                className="absolute -top-4 -right-4 bg-[#111113] border border-[#00f7ff]/30 text-gray-400 hover:text-[#00f7ff] p-2.5 rounded-full hover:rotate-90 transition-all duration-300 shadow-lg z-50 hover:shadow-[0_0_15px_rgba(0,247,255,0.2)]"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              </button>
              <img
                src={selectedCertificate}
                alt="Certificate"
                className="w-auto max-w-full max-h-[85vh] object-contain rounded-2xl"
                onClick={(e) => e.stopPropagation()}
              />
            </div>
          </div>,
          document.body,
        )}

      {/* RESUME OPTIONS MODAL */}
      {mounted &&
        isResumeModalOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[99999] flex items-center justify-center p-4 sm:p-8"
            style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0 }}
          >
            <div
              className="absolute inset-0 bg-black/80 backdrop-blur-md transition-opacity"
              onClick={() => setIsResumeModalOpen(false)}
            ></div>
            <div className="bg-[#0a0a0b]/95 border border-[#00f7ff]/20 rounded-3xl w-full max-w-sm p-6 shadow-[0_0_50px_rgba(0,247,255,0.1)] relative transform transition-all scale-100 opacity-100 flex flex-col items-center text-center">
              {/* Glowing accent at the top */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-1 bg-gradient-to-r from-transparent via-[#00f7ff] to-transparent opacity-50 rounded-full"></div>

              <button
                onClick={() => setIsResumeModalOpen(false)}
                className="absolute top-4 right-4 text-gray-500 hover:text-white hover:rotate-90 transition-all duration-300"
              >
                <X size={20} />
              </button>

              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00f7ff]/20 to-blue-500/10 border border-[#00f7ff]/20 flex items-center justify-center mb-4 shadow-[inset_0_0_15px_rgba(0,247,255,0.1)]">
                <Briefcase size={22} className="text-[#00f7ff]" />
              </div>

              <h3 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400 mb-2">
                Resume Options
              </h3>
              <p className="text-gray-400 mb-6 text-sm">
                Choose how you would like to view my resume.
              </p>

              <div className="flex flex-col gap-3 w-full">
                <button
                  onClick={handleViewResume}
                  className="w-full flex items-center gap-3 bg-[#111113] hover:bg-[#1a1a1c] border border-white/5 hover:border-white/20 rounded-xl py-3 px-4 transition-all duration-300 group"
                >
                  <div className="w-8 h-8 rounded-lg bg-[var(--cv-vegas-gold)]/10 border border-[var(--cv-vegas-gold)]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Eye size={18} className="text-[var(--cv-vegas-gold)]" />
                  </div>
                  <span className="flex-1 text-center font-medium text-gray-300 group-hover:text-white text-sm">
                    View Resume
                  </span>
                </button>

                <a
                  href={
                    resumeData.resume_file || "/documents/Ashiqur_Resume.pdf"
                  }
                  download="Ashiqur_Resume.pdf"
                  onClick={() => setIsResumeModalOpen(false)}
                  className="w-full flex items-center gap-3 bg-gradient-to-r from-[#00f7ff]/20 to-blue-500/10 border border-[#00f7ff]/40 text-[#00f7ff] rounded-xl py-3 px-4 hover:from-[#00f7ff]/30 hover:to-blue-500/20 transition-all shadow-[inset_0_0_20px_rgba(0,247,255,0.1)] hover:shadow-[0_0_20px_rgba(0,247,255,0.2)] transform hover:-translate-y-1 group font-bold text-sm"
                >
                  <div className="w-8 h-8 rounded-lg bg-[#00f7ff]/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Download size={18} />
                  </div>
                  <span className="flex-1 text-center">Download Resume</span>
                </a>
              </div>
            </div>
          </div>,
          document.body,
        )}
    </main>
  );
}

/* ============ brand icons ============ */

// Flutter (simple-icons)
function FlutterIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M14.598 10.684h2.828l-5.657 5.658l5.657 5.656h-2.828L8.94 16.341zm-.194-8.68h2.829L5.919 13.318l-1.414-1.414z" />
    </svg>
  );
}

// Laravel (simple-icons)
function LaravelIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M23.642 5.43a.364.364 0 0 1 .014.1v5.149c0 .135-.073.26-.189.326l-4.323 2.49v4.934a.378.378 0 0 1-.188.326L9.93 23.949a.316.316 0 0 1-.066.027c-.008.002-.016.008-.024.01a.348.348 0 0 1-.192 0c-.011-.002-.02-.008-.03-.012c-.02-.008-.042-.014-.062-.025L.533 18.755a.376.376 0 0 1-.189-.326V2.974c0-.033.005-.066.014-.098c.003-.012.01-.02.014-.032a.369.369 0 0 1 .023-.058c.004-.013.015-.022.023-.033l.033-.045c.012-.01.025-.018.037-.027c.014-.012.027-.024.041-.034H.53L5.043.05a.375.375 0 0 1 .375 0L9.93 2.647h.002c.015.01.027.021.04.033l.038.027c.013.014.02.03.033.045c.008.011.02.021.025.033c.01.02.017.038.024.058c.003.011.01.021.013.032c.01.031.014.064.014.098v9.652l3.76-2.164V5.527c0-.033.004-.066.013-.098c.003-.01.01-.02.013-.032a.487.487 0 0 1 .024-.059c.007-.012.018-.02.025-.033c.012-.015.021-.03.033-.043c.012-.012.025-.02.037-.028c.014-.01.026-.023.041-.032h.001l4.513-2.598a.375.375 0 0 1 .375 0l4.513 2.598c.016.01.027.021.042.031c.012.01.025.018.036.028c.013.014.022.03.034.044c.008.012.019.021.024.033a.3.3 0 0 1 .024.06c.006.01.012.021.015.032m-.74 5.032V6.179l-1.578.908l-2.182 1.256v4.283zm-4.51 7.75v-4.287l-2.147 1.225l-6.126 3.498v4.325zM1.093 3.624v14.588l8.273 4.761v-4.325l-4.322-2.445l-.002-.003H5.04c-.014-.01-.025-.021-.04-.031c-.011-.01-.024-.018-.035-.027l-.001-.002c-.013-.012-.021-.025-.031-.04c-.01-.011-.021-.022-.028-.036h-.002c-.008-.014-.013-.031-.02-.047c-.006-.016-.014-.027-.018-.043a.49.49 0 0 1-.008-.057c-.002-.014-.006-.027-.006-.041V5.789l-2.18-1.257zM5.23.81L1.47 2.974l3.76 2.164l3.758-2.164zm1.956 13.505l2.182-1.256V3.624l-1.58.91l-2.182 1.255v9.435zm11.581-10.95l-3.76 2.163l3.76 2.163l3.759-2.164zm-.376 4.978L16.21 7.087l-1.58-.907v4.283l2.182 1.256l1.58.908zm-8.65 9.654l5.514-3.148l2.756-1.572l-3.757-2.163l-4.323 2.489l-3.941 2.27z" />
    </svg>
  );
}

// Problem solving — Solar "programming broken"
function ProgrammingIcon() {
  return (
    <svg
      width="34"
      height="34"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M17 15h-5m-5-5l.234.195c1.282 1.068 1.923 1.602 1.923 2.305c0 .703-.64 1.237-1.923 2.305L7 15" />
      <path d="M22 12c0 4.714 0 7.071-1.465 8.535C19.072 22 16.714 22 12 22s-7.071 0-8.536-1.465C2 19.072 2 16.714 2 12s0-7.071 1.464-8.536C4.93 2 7.286 2 12 2c4.714 0 7.071 0 8.535 1.464c.974.974 1.3 2.343 1.41 4.536" />
    </svg>
  );
}

/* ---- social brand icons (lucide has no brand marks) ---- */
function GitHubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 .5C5.73.5.5 5.73.5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.73-1.56-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5Z" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29ZM5.34 7.43a2.07 2.07 0 1 1 0-4.14 2.07 2.07 0 0 1 0 4.14ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.66l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231 5.45-6.231Zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77Z" />
    </svg>
  );
}
