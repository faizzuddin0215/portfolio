"use client";

import React, { useState, useMemo, useEffect, useRef } from "react";
import {
  projectsData,
  skillsData,
  Project,
} from "@/data/projects";
import {
  workExperiences,
  educationList,
  profileInfo,
} from "@/data/experience";
import {
  packageCategories,
  servicePackages,
  ServicePackage,
} from "@/data/packages";
import {
  Code2,
  Layers,
  Database,
  Mail,
  Search,
  Sparkles,
  Server,
  Smartphone,
  CheckCircle2,
  Workflow,
  X,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Send,
  Globe,
  ShieldCheck,
  ShoppingBag,
  Briefcase,
  GraduationCap,
  MapPin,
  MessageCircle,
  Languages,
  Clock,
  Tag,
} from "lucide-react";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

function withBasePath(path?: string) {
  if (!path) return undefined;
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  return `${basePath}${path}`;
}

function GithubIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      stroke="currentColor"
      strokeWidth="2"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ProjectImagePreview({
  src,
  alt,
  category,
  aspectRatio = "aspect-video",
  className = "",
}: {
  src?: string;
  alt: string;
  category: string;
  aspectRatio?: string;
  className?: string;
}) {
  const resolvedSrc = withBasePath(src);
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement | null>(null);
  const hasError = !resolvedSrc || failedSrc === resolvedSrc;

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth === 0 && resolvedSrc) {
      const frame = requestAnimationFrame(() => setFailedSrc(resolvedSrc));
      return () => cancelAnimationFrame(frame);
    }
  }, [resolvedSrc]);

  const categoryGradients: Record<
    string,
    { bg: string; iconBg: string; text: string; badge: string }
  > = {
    saas: {
      bg: "from-indigo-950/70 via-neutral-900 to-neutral-950",
      iconBg: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
      text: "text-indigo-400",
      badge: "SaaS & API",
    },
    business: {
      bg: "from-emerald-950/70 via-neutral-900 to-neutral-950",
      iconBg: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
      text: "text-emerald-400",
      badge: "Enterprise ERP",
    },
    ecommerce: {
      bg: "from-amber-950/70 via-neutral-900 to-neutral-950",
      iconBg: "bg-amber-500/20 text-amber-400 border-amber-500/30",
      text: "text-amber-400",
      badge: "E-Commerce",
    },
    mobile: {
      bg: "from-cyan-950/70 via-neutral-900 to-neutral-950",
      iconBg: "bg-cyan-500/20 text-cyan-400 border-cyan-500/30",
      text: "text-cyan-400",
      badge: "Mobile & Hybrid",
    },
  };

  const theme = categoryGradients[category] || categoryGradients.saas;

  if (hasError) {
    return (
      <div
        className={`relative w-full ${aspectRatio} rounded-xl overflow-hidden bg-gradient-to-br ${theme.bg} border border-neutral-800/80 flex flex-col justify-between p-3.5 select-none ${className}`}
      >
        {/* Mockup Top Window Bar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/60" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
            <div className="w-2 h-2 rounded-full bg-green-500/60" />
          </div>
          <span className="text-[10px] font-mono text-neutral-500 px-2 py-0.5 rounded bg-neutral-900/90 border border-neutral-800">
            {theme.badge}
          </span>
        </div>

        {/* Center Mockup Indicator */}
        <div className="flex flex-col items-center justify-center text-center my-auto">
          <div className={`p-2.5 rounded-xl border ${theme.iconBg} mb-2 shadow-inner`}>
            {category === "mobile" ? (
              <Smartphone className="w-5 h-5" />
            ) : category === "business" ? (
              <Layers className="w-5 h-5" />
            ) : category === "ecommerce" ? (
              <ShoppingBag className="w-5 h-5" />
            ) : (
              <Globe className="w-5 h-5" />
            )}
          </div>
          <span className="text-xs font-semibold text-neutral-300 line-clamp-1 max-w-[85%]">
            {alt}
          </span>
          <span className="text-[10px] text-neutral-500 mt-0.5 font-medium">
            Tangkapan Skrin Antaramuka
          </span>
        </div>

        {/* Bottom subtle grid accents */}
        <div className="flex items-center justify-between text-[9px] text-neutral-500 font-mono">
          <span>1920 × 1080</span>
          <span>UI Showcase</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`relative w-full ${aspectRatio} rounded-xl overflow-hidden bg-neutral-950 border border-neutral-800/80 ${className}`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={imgRef}
        src={resolvedSrc}
        alt={alt}
        onError={() => resolvedSrc && setFailedSrc(resolvedSrc)}
        className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
      />
    </div>
  );
}

export default function PortfolioHome() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeModalImage, setActiveModalImage] = useState<string | null>(null);
  const [showExperience, setShowExperience] = useState<boolean>(false);
  const [activePackageCategory, setActivePackageCategory] =
    useState<ServicePackage["categoryId"]>("landing-page");
  const [enquiryName, setEnquiryName] = useState<string>("");
  const [enquiryService, setEnquiryService] = useState<string>("Sistem Web / SaaS Custom");
  const [enquiryBudget, setEnquiryBudget] = useState<string>("Belum Pasti / Bincang Dulu");
  const [enquiryMessage, setEnquiryMessage] = useState<string>("");
  const [enquiryError, setEnquiryError] = useState<string>("");

  function handleSelectPackage(pkg: ServicePackage) {
    setEnquiryService(pkg.enquiryServiceLabel);
    setEnquiryBudget(pkg.enquiryBudgetLabel);
    const contactEl = document.getElementById("contact");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
    setTimeout(() => {
      const nameInput = document.getElementById("enquiry-name");
      nameInput?.focus();
    }, 400);
  }

  function handleEnquirySubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const cleanName = enquiryName.trim();
    const cleanMessage = enquiryMessage.trim();

    if (!cleanName || !cleanMessage) {
      setEnquiryError("Sila isi nama anda dan ringkasan pertanyaan atau keperluan projek.");
      return;
    }

    setEnquiryError("");
    const whatsappNumber = `6${profileInfo.phone.replace(/-/g, "")}`;
    const formattedText = [
      "Assalamualaikum / Hai Faizzuddin, saya ingin membuat pertanyaan projek:",
      "",
      `*Nama / Syarikat:* ${cleanName}`,
      `*Jenis Sistem:* ${enquiryService}`,
      `*Anggaran Bajet:* ${enquiryBudget}`,
      `*Pertanyaan / Keperluan:*`,
      cleanMessage,
    ].join("\n");

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(formattedText)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  }

  const categories = [
    { id: "all", label: "Semua Projek", count: projectsData.length },
    {
      id: "saas",
      label: "SaaS & Tempahan",
      count: projectsData.filter((p) => p.category === "saas").length,
    },
    {
      id: "business",
      label: "Operasi & ERP",
      count: projectsData.filter((p) => p.category === "business").length,
    },
    {
      id: "ecommerce",
      label: "E-Dagang & Kios",
      count: projectsData.filter((p) => p.category === "ecommerce").length,
    },
    {
      id: "mobile",
      label: "Mobile & API",
      count: projectsData.filter((p) => p.category === "mobile").length,
    },
  ];

  const filteredProjects = useMemo(() => {
    return projectsData.filter((project) => {
      const matchesCategory =
        activeCategory === "all" || project.category === activeCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        query === "" ||
        project.title.toLowerCase().includes(query) ||
        project.subtitle.toLowerCase().includes(query) ||
        project.summary.toLowerCase().includes(query) ||
        project.techStack.some((t) => t.toLowerCase().includes(query));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  return (
    <div className="relative min-h-screen bg-neutral-950 text-neutral-100 selection:bg-indigo-500 selection:text-white">
      {/* Background Glow Accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-gradient-to-tr from-indigo-600/20 via-sky-600/10 to-transparent blur-3xl opacity-60 rounded-full" />
        <div className="absolute top-1/3 -left-40 w-[500px] h-[500px] bg-indigo-900/10 blur-3xl rounded-full" />
        <div className="absolute top-2/3 -right-40 w-[600px] h-[600px] bg-purple-900/10 blur-3xl rounded-full" />
      </div>

      {/* Navigation Header */}
      <header className="sticky top-0 z-40 border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-black ring-1 ring-white/15 shadow-lg shadow-indigo-500/20 shrink-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath("/logo.jpg")}
                alt="Faiz Software Developer Logo"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-neutral-100 tracking-tight">Faizzuddin</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Work
                </span>
              </div>
              <p className="text-xs text-neutral-400">{profileInfo.headline}</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-300">
            <a href="#projects" className="hover:text-white transition-colors">
              Projek ({projectsData.length})
            </a>
            <a href="#packages" className="hover:text-white transition-colors">
              Pakej
            </a>
            <a
              href="#experience"
              onClick={() => setShowExperience(true)}
              className="hover:text-white transition-colors"
            >
              Pengalaman
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Kemahiran
            </a>
            <a href="#contact" className="hover:text-white transition-colors">
              Hubungi
            </a>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="https://github.com/faizzuddin0215"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-neutral-400 hover:text-white hover:bg-neutral-800 transition"
              title="GitHub Profile"
            >
              <GithubIcon className="w-5 h-5" />
            </a>
            <a
              href="#contact"
              className="px-4 py-2 text-xs sm:text-sm font-medium rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white transition shadow-sm shadow-indigo-600/30 flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>Hubungi Saya</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-14 pb-16 md:pt-20 md:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <div className="mx-auto mb-6 w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden bg-black ring-1 ring-indigo-500/30 shadow-2xl shadow-indigo-500/20">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={withBasePath("/logo.jpg")}
              alt="Faiz Software Developer"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-neutral-900 border border-neutral-800 text-xs text-neutral-300 mb-6 shadow-inner">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
            <span>Pembangun Sistem Web, Multi-Tenant SaaS & Aplikasi Perusahaan</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white leading-tight md:leading-[1.15]">
            Membina Solusi Digital Sebenar yang{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-300 to-indigo-200 bg-clip-text text-transparent">
              Menjana Hasil Perniagaan
            </span>
          </h1>

          <p className="mt-6 text-base sm:text-lg text-neutral-400 leading-relaxed">
            Hai, saya <strong className="text-neutral-200">Faizzuddin</strong> — Senior Software
            Engineer dengan lebih 7 tahun pengalaman dalam <strong className="text-neutral-200">Laravel</strong>,{" "}
            <strong className="text-neutral-200">Python</strong> &amp;{" "}
            <strong className="text-neutral-200">Next.js</strong>. Saya membantu perniagaan membina
            sistem operasi yang stabil dan berskala — daripada sistem tempahan, POS &amp;
            perakaunan, kawalan inventori, CRM, hingga ke platform e-dagang dan kios layan diri.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-700 hover:from-indigo-500 hover:to-indigo-600 text-white font-medium text-sm transition shadow-lg shadow-indigo-600/25 flex items-center gap-2 group"
            >
              <span>Terokai {projectsData.length} Projek Saya</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white font-medium text-sm transition flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-indigo-400" />
              <span>Hubungi Saya</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-14 pt-10 border-t border-neutral-800/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80">
              <div className="text-2xl font-bold text-indigo-400">{profileInfo.experienceYears}</div>
              <div className="text-xs text-neutral-400 mt-1 font-medium">Pengalaman Laravel & Python</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80">
              <div className="text-2xl font-bold text-sky-400">{projectsData.length}+</div>
              <div className="text-xs text-neutral-400 mt-1 font-medium">Sistem Pengeluaran & Bisnes</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80">
              <div className="text-2xl font-bold text-emerald-400">End-to-End</div>
              <div className="text-xs text-neutral-400 mt-1 font-medium">Backend, UI & Integrasi API</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80">
              <div className="text-2xl font-bold text-purple-400">Full-Stack</div>
              <div className="text-xs text-neutral-400 mt-1 font-medium">Laravel, Python & Next.js</div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section id="projects" className="py-16 border-t border-neutral-800/60 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">
              <Layers className="w-4 h-4" />
              Portfolio Karya Sebenar
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Koleksi Projek & Penyelesaian Sistem
            </h2>
            <p className="text-neutral-400 text-sm mt-1">
              Setiap projek dibina untuk menyelesaikan masalah operasi harian, kewangan, dan transaksi bisnes.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              placeholder="Cari cth: Laravel, Billplz..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl bg-neutral-900 border border-neutral-800 text-sm text-neutral-200 placeholder-neutral-500 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 transition"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-white text-xs"
              >
                Padam
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition flex items-center gap-2 ${
                activeCategory === cat.id
                  ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30"
                  : "bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800/80"
              }`}
            >
              <span>{cat.label}</span>
              <span
                className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                  activeCategory === cat.id
                    ? "bg-indigo-700 text-white"
                    : "bg-neutral-800 text-neutral-400"
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-16 bg-neutral-900/30 rounded-2xl border border-neutral-800">
            <p className="text-neutral-400 text-sm">
              Tiada projek dijumpai sepadan dengan carian &quot;{searchQuery}&quot;.
            </p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-3 text-xs text-indigo-400 hover:underline"
            >
              Reset Tapisan
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project) => (
              <div
                key={project.id}
                onClick={() => {
                  setSelectedProject(project);
                  setActiveModalImage(project.image || null);
                }}
                className="group cursor-pointer rounded-2xl bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800 hover:border-indigo-500/50 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 relative"
              >
                <div>
                  {/* Project Screenshot / Visual Preview */}
                  <div className="mb-4">
                    <ProjectImagePreview
                      src={project.image}
                      alt={project.title}
                      category={project.category}
                      aspectRatio="aspect-[16/10]"
                    />
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-[11px] font-semibold text-indigo-400 tracking-wider uppercase">
                      {project.categoryLabel}
                    </span>
                    {project.badge && (
                      <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700/60">
                        {project.badge}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors flex items-center justify-between">
                    <span>{project.title}</span>
                    <ChevronRight className="w-4 h-4 text-neutral-500 group-hover:text-indigo-400 group-hover:translate-x-1 transition-all" />
                  </h3>

                  <p className="text-xs text-neutral-400 font-medium mt-1 mb-3">
                    {project.subtitle}
                  </p>

                  <p className="text-xs text-neutral-300 line-clamp-3 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-4 pt-4 border-t border-neutral-800/80">
                    <div className="text-[11px] font-semibold text-neutral-400 mb-2">
                      Ciri Utama:
                    </div>
                    <ul className="space-y-1.5">
                      {project.highlights.slice(0, 2).map((item, idx) => (
                        <li
                          key={idx}
                          className="text-[11px] text-neutral-300 flex items-start gap-1.5"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
                          <span className="line-clamp-1">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-neutral-800/80 flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10px] px-2 py-0.5 rounded-md bg-neutral-800/90 text-neutral-300 border border-neutral-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Interactive Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-neutral-900 border border-neutral-800 rounded-2xl p-6 sm:p-8 text-neutral-100 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-5 right-5 p-2 rounded-xl text-neutral-400 hover:text-white bg-neutral-800/80 hover:bg-neutral-800 transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                {selectedProject.categoryLabel}
              </span>
              <span className="text-neutral-500">•</span>
              <span className="text-xs text-neutral-400">{selectedProject.year}</span>
              {selectedProject.badge && (
                <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-neutral-800 text-neutral-300 border border-neutral-700">
                  {selectedProject.badge}
                </span>
              )}
            </div>

            <h2 className="text-2xl font-bold text-white">{selectedProject.title}</h2>
            <p className="text-sm text-neutral-400 mt-1">{selectedProject.subtitle}</p>

            {/* Modal Image Preview & Gallery */}
            <div className="mt-5 space-y-3">
              <ProjectImagePreview
                src={activeModalImage || selectedProject.image}
                alt={selectedProject.title}
                category={selectedProject.category}
                aspectRatio="aspect-video"
              />

              {/* Gallery Thumbnails if multiple images exist */}
              {selectedProject.gallery && selectedProject.gallery.length > 1 && (
                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-wider text-neutral-400 mb-1.5 flex items-center justify-between">
                    <span>Galeri Tangkapan Skrin ({selectedProject.gallery.length} Paparan)</span>
                    <span className="text-[10px] font-normal text-neutral-500">Klik untuk lihat skrin penuh</span>
                  </div>
                  <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
                    {selectedProject.gallery.map((imgUrl, idx) => {
                      const isSelected =
                        (activeModalImage || selectedProject.image) === imgUrl;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveModalImage(imgUrl)}
                          className={`relative w-20 h-12 rounded-lg overflow-hidden border-2 transition shrink-0 cursor-pointer ${
                            isSelected
                              ? "border-indigo-500 ring-2 ring-indigo-500/40 scale-105"
                              : "border-neutral-800 opacity-60 hover:opacity-100"
                          }`}
                        >
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={withBasePath(imgUrl)}
                            alt={`${selectedProject.title} screenshot ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                Penerangan Sistem & Cabaran
              </h4>
              <p className="text-sm text-neutral-300 leading-relaxed">
                {selectedProject.description}
              </p>
            </div>

            {/* Architecture Flow */}
            {selectedProject.architecture && (
              <div className="mt-6 p-4 rounded-xl bg-neutral-950 border border-neutral-800">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">
                  <Workflow className="w-4 h-4" />
                  Aliran Seni Bina & Integrasi
                </div>
                <div className="space-y-2 mt-3">
                  {selectedProject.architecture.map((flow, idx) => (
                    <div
                      key={idx}
                      className="text-xs font-mono text-neutral-300 bg-neutral-900/90 px-3 py-2 rounded-lg border border-neutral-800/80 flex items-center gap-2"
                    >
                      <span className="w-5 h-5 rounded-full bg-indigo-950 text-indigo-400 text-[10px] flex items-center justify-center font-bold">
                        {idx + 1}
                      </span>
                      <span>{flow}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Database Models */}
            {selectedProject.modelsOrEntities && (
              <div className="mt-6">
                <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2 flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-sky-400" />
                  Struktur Model / Entiti Data
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {selectedProject.modelsOrEntities.map((m) => (
                    <span
                      key={m}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-neutral-800/80 text-sky-300 border border-sky-900/40"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Key Highlights */}
            <div className="mt-6">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-3">
                Ciri & Pencapaian Utama
              </h4>
              <ul className="space-y-2">
                {selectedProject.highlights.map((item, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-neutral-300 flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="mt-6 pt-6 border-t border-neutral-800">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-neutral-400 mb-2">
                Teknologi yang Digunakan
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs px-2.5 py-1 rounded-lg bg-neutral-800 text-neutral-200 border border-neutral-700"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="mt-8 flex flex-wrap items-center justify-end gap-3">
              <button
                onClick={() => {
                  setSelectedProject(null);
                  setActiveModalImage(null);
                }}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition cursor-pointer"
              >
                Tutup
              </button>
              {selectedProject.demoUrl && (
                <a
                  href={selectedProject.demoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-emerald-600 hover:bg-emerald-500 text-white transition flex items-center gap-1.5 shadow-sm shadow-emerald-600/30"
                >
                  <Globe className="w-4 h-4" />
                  <span>Lawat Demo Live</span>
                </a>
              )}
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition flex items-center gap-1.5 shadow-sm shadow-indigo-600/30"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>Lihat di GitHub</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Skills & Architecture Matrix Section */}
      <section id="skills" className="py-16 border-t border-neutral-800/60 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">
            <Code2 className="w-4 h-4" />
            Kecekapan Teknikal
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Tech Stack & Kepakaran Kejuruteraan
          </h2>
          <p className="text-neutral-400 text-sm mt-1">
            Dibangunkan berasaskan amalan terbaik industri untuk kebolehskalaan, kestabilan dan kemudahan penyelenggaraan.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Backend */}
          <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 p-6">
            <div className="w-10 h-10 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 flex items-center justify-center mb-4">
              <Server className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Backend & Senibina Data</h3>
            <p className="text-xs text-neutral-400 mb-6">
              Penguasaan mendalam dalam Laravel, pangkalan data relasi dan integrasi API.
            </p>
            <div className="space-y-4">
              {skillsData.backend.map((skill) => (
                <div key={skill.name} className="border-b border-neutral-800/80 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between text-xs font-semibold text-neutral-200">
                    <span>{skill.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-indigo-300">
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 mt-1">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Frontend & Mobile */}
          <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 p-6">
            <div className="w-10 h-10 rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20 flex items-center justify-center mb-4">
              <Smartphone className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Frontend & Mobile Hibrid</h3>
            <p className="text-xs text-neutral-400 mb-6">
              Aplikasi moden bertaraf pengeluaran untuk Web, Android dan iOS.
            </p>
            <div className="space-y-4">
              {skillsData.frontend.map((skill) => (
                <div key={skill.name} className="border-b border-neutral-800/80 pb-3 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between text-xs font-semibold text-neutral-200">
                    <span>{skill.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-neutral-800 text-sky-300">
                      {skill.level}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400 mt-1">{skill.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Integrasi & Penyelesaian Tempatan */}
          <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 p-6">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h3 className="text-lg font-bold text-white mb-1">Integrasi Tempatan & API</h3>
            <p className="text-xs text-neutral-400 mb-6">
              Pengalaman sebenar mengintegrasikan gerbang pembayaran & automasi tempatan.
            </p>
            <div className="space-y-4">
              {skillsData.integrations.map((item) => (
                <div key={item.name} className="border-b border-neutral-800/80 pb-3 last:border-0 last:pb-0">
                  <div className="text-xs font-semibold text-neutral-200">{item.name}</div>
                  <p className="text-[11px] text-neutral-400 mt-1">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Work Experience & Education Section */}
      <section id="experience" className="py-16 border-t border-neutral-800/60 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">
              <Briefcase className="w-4 h-4" />
              Latar Belakang Kerjaya
            </div>
            <h2 className="text-3xl font-bold tracking-tight text-white">
              Pengalaman Kerja &amp; Pendidikan
            </h2>
            <p className="text-neutral-400 text-sm mt-1 max-w-2xl">
              {profileInfo.summary}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-300 shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-neutral-900 border border-neutral-800">
              <MapPin className="w-3.5 h-3.5 text-indigo-400" />
              {profileInfo.location}
            </span>
            <button
              type="button"
              onClick={() => setShowExperience((prev) => !prev)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold transition shadow-sm shadow-indigo-600/25 cursor-pointer"
            >
              <span>
                {showExperience
                  ? "Sembunyikan Pengalaman"
                  : `Lihat Pengalaman (${workExperiences.length} Jawatan)`}
              </span>
              {showExperience ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {showExperience && (
          <div className="mt-12 animate-in fade-in duration-300">
        {/* Experience Timeline */}
        <div className="relative space-y-6 before:absolute before:inset-y-2 before:left-4 md:before:left-6 before:w-px before:bg-gradient-to-b before:from-indigo-500/60 before:via-neutral-800 before:to-transparent">
          {workExperiences.map((exp) => (
            <div key={exp.id} className="relative pl-12 md:pl-16">
              {/* Timeline Dot */}
              <div
                className={`absolute left-2.5 md:left-4.5 top-6 w-3 h-3 rounded-full ring-4 ring-neutral-950 ${
                  exp.isCurrent
                    ? "bg-emerald-400 shadow-sm shadow-emerald-400/50"
                    : "bg-indigo-500"
                }`}
              />

              <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 hover:border-indigo-500/40 transition-colors p-6 sm:p-7">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-lg font-bold text-white">{exp.role}</h3>
                      {exp.isCurrent && (
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                          Semasa
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-medium text-indigo-400 mt-0.5">{exp.company}</p>
                  </div>
                  <span className="self-start sm:self-center text-xs font-mono px-3 py-1 rounded-lg bg-neutral-950 text-neutral-300 border border-neutral-800">
                    {exp.period}
                  </span>
                </div>

                {exp.subtitle && (
                  <p className="text-xs text-neutral-400 mb-4">{exp.subtitle}</p>
                )}

                {exp.highlights && (
                  <ul className="space-y-2 mt-4">
                    {exp.highlights.map((item, idx) => (
                      <li key={idx} className="text-xs sm:text-sm text-neutral-300 flex items-start gap-2.5 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.subProjects && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                    {exp.subProjects.map((sub) => (
                      <div
                        key={sub.name}
                        className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800/80"
                      >
                        <h4 className="text-xs font-bold text-white mb-2 flex items-center gap-1.5">
                          <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                          {sub.name}
                        </h4>
                        <ul className="space-y-1.5">
                          {sub.details.map((detail, idx) => (
                            <li key={idx} className="text-xs text-neutral-400 leading-relaxed flex items-start gap-2">
                              <span className="text-neutral-600 mt-1">•</span>
                              <span>{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                <div className="mt-5 pt-4 border-t border-neutral-800/80 flex flex-wrap gap-1.5">
                  {exp.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="text-[11px] px-2.5 py-0.5 rounded-md bg-neutral-800/90 text-neutral-300 border border-neutral-700/50"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Education & Languages Grid */}
        <div className="mt-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl bg-neutral-900/60 border border-neutral-800 p-6">
            <div className="flex items-center gap-2 text-xs font-semibold text-sky-400 uppercase tracking-wider mb-4">
              <GraduationCap className="w-4 h-4" />
              Pendidikan Akademik
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {educationList.map((edu) => (
                <div
                  key={edu.degree + edu.institution}
                  className="p-4 rounded-xl bg-neutral-950/80 border border-neutral-800/80 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1.5">
                      <span className="text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-sky-500/10 text-sky-400 border border-sky-500/20">
                        {edu.level}
                      </span>
                      <span className="text-[11px] font-mono text-neutral-400">{edu.period}</span>
                    </div>
                    <h4 className="text-sm font-bold text-white leading-snug">{edu.degree}</h4>
                  </div>
                  <p className="text-xs text-neutral-400 mt-2">{edu.institution}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-neutral-900/60 border border-neutral-800 p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-400 uppercase tracking-wider mb-4">
                <Languages className="w-4 h-4" />
                Bahasa & Profil Ringkas
              </div>
              <div className="space-y-3">
                {profileInfo.languages.map((lang) => (
                  <div
                    key={lang.name}
                    className="p-3.5 rounded-xl bg-neutral-950/80 border border-neutral-800/80 flex items-center justify-between"
                  >
                    <span className="text-sm font-semibold text-white">{lang.name}</span>
                    <span className="text-xs text-emerald-400 font-medium">{lang.level}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-neutral-800/80 space-y-2 text-xs text-neutral-400">
              <div className="font-semibold text-neutral-200">{profileInfo.fullName}</div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                <span>{profileInfo.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <a
                  href={`https://wa.me/6${profileInfo.phone.replace(/-/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-emerald-400 transition"
                >
                  WhatsApp: {profileInfo.phone}
                </a>
              </div>
            </div>
          </div>
        </div>
          </div>
        )}
      </section>

      {/* Service Packages by Category Section */}
      <section id="packages" className="py-16 border-t border-neutral-800/60 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-2">
            <Tag className="w-4 h-4" />
            Pakej &amp; Servis
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">
            Pilih Pakej Mengikut Keperluan Anda
          </h2>
          <p className="text-neutral-400 text-sm mt-2">
            Pilih kategori di bawah untuk melihat pakej, skop kerja dan anggaran harga.
          </p>
        </div>

        {/* Package Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
          {packageCategories.map((cat) => {
            const isActive = activePackageCategory === cat.id;
            const count = servicePackages.filter((p) => p.categoryId === cat.id).length;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActivePackageCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? "bg-indigo-600 text-white shadow-sm shadow-indigo-600/30"
                    : "bg-neutral-900 hover:bg-neutral-800 text-neutral-400 hover:text-neutral-200 border border-neutral-800/80"
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                    isActive ? "bg-indigo-700 text-white" : "bg-neutral-800 text-neutral-400"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Category Subtitle */}
        <p className="text-center text-xs sm:text-sm text-neutral-400 mb-8 max-w-xl mx-auto">
          {packageCategories.find((c) => c.id === activePackageCategory)?.subtitle}
        </p>

        {/* Packages Grid under Selected Category */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {servicePackages
            .filter((pkg) => pkg.categoryId === activePackageCategory)
            .map((pkg) => (
              <div
                key={pkg.id}
                className={`rounded-2xl p-6 sm:p-8 flex flex-col justify-between border transition-all ${
                  pkg.highlighted
                    ? "bg-gradient-to-b from-indigo-950/40 via-neutral-900/90 to-neutral-900 border-indigo-500/50 shadow-xl shadow-indigo-500/10"
                    : "bg-neutral-900/60 border-neutral-800 hover:border-neutral-700"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <h3 className="text-xl font-bold text-white">{pkg.name}</h3>
                    {pkg.badge && (
                      <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 shrink-0">
                        {pkg.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-baseline gap-3 mb-3">
                    <span className="text-2xl sm:text-3xl font-extrabold text-white">
                      {pkg.price}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs text-neutral-400">
                      <Clock className="w-3.5 h-3.5 text-sky-400" />
                      {pkg.timeline}
                    </span>
                  </div>

                  <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed mb-6">
                    {pkg.description}
                  </p>

                  <div className="border-t border-neutral-800/80 pt-5 space-y-2.5">
                    {pkg.features.map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleSelectPackage(pkg)}
                  className={`mt-8 w-full py-3 px-4 rounded-xl text-sm font-semibold transition flex items-center justify-center gap-2 cursor-pointer ${
                    pkg.highlighted
                      ? "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/25"
                      : "bg-neutral-800 hover:bg-neutral-700 text-white border border-neutral-700"
                  }`}
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Pilih Pakej Ini</span>
                </button>
              </div>
            ))}
        </div>

        {activePackageCategory !== "custom-quote" && (
          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={() => setActivePackageCategory("custom-quote")}
              className="inline-flex items-center gap-2 text-xs sm:text-sm text-neutral-400 hover:text-indigo-300 transition cursor-pointer"
            >
              <span>Perlukan keperluan khas atau bajet tersendiri?</span>
              <span className="font-semibold text-indigo-400 underline underline-offset-4">
                Lihat Pakej Custom &rarr;
              </span>
            </button>
          </div>
        )}
      </section>

      {/* Contact & Enquiry Section */}
      <section id="contact" className="py-20 border-t border-neutral-800/60 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-10">
            <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mx-auto mb-4">
              <Send className="w-5 h-5" />
            </div>
            <h2 className="text-3xl font-bold text-white tracking-tight">Mari Bekerjasama</h2>
            <p className="text-neutral-400 text-sm mt-3 leading-relaxed max-w-xl mx-auto">
              Ada idea sistem, keperluan bisnes, atau ingin bertanyakan kos &amp; tempoh pembangunan?
              Isi borang pertanyaan di bawah dan terus hantar ke WhatsApp saya.
            </p>
          </div>

          {/* WhatsApp Enquiry Form */}
          <form
            onSubmit={handleEnquirySubmit}
            className="rounded-2xl bg-neutral-900/70 border border-neutral-800 p-6 sm:p-8 shadow-2xl text-left space-y-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="enquiry-name" className="block text-xs font-semibold text-neutral-300 mb-2">
                  Nama / Syarikat <span className="text-rose-400">*</span>
                </label>
                <input
                  id="enquiry-name"
                  type="text"
                  placeholder="cth: Ali / Syarikat Maju Sdn Bhd"
                  value={enquiryName}
                  onChange={(e) => setEnquiryName(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
                />
              </div>

              <div>
                <label htmlFor="enquiry-service" className="block text-xs font-semibold text-neutral-300 mb-2">
                  Jenis Sistem / Servis
                </label>
                <select
                  id="enquiry-service"
                  value={enquiryService}
                  onChange={(e) => setEnquiryService(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
                >
                  {servicePackages.map((pkg) => (
                    <option key={pkg.id} value={pkg.enquiryServiceLabel}>
                      {pkg.enquiryServiceLabel} ({pkg.price})
                    </option>
                  ))}
                  <option value="Sistem Web / SaaS Custom">Sistem Web / SaaS Custom</option>
                  <option value="Integrasi API / Penyelenggaraan">Integrasi API / Penyelenggaraan</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="enquiry-budget" className="block text-xs font-semibold text-neutral-300 mb-2">
                Anggaran Bajet (Pilihan)
              </label>
              <select
                id="enquiry-budget"
                value={enquiryBudget}
                onChange={(e) => setEnquiryBudget(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition"
              >
                <option value="Belum Pasti / Bincang Dulu">Belum Pasti / Bincang Dulu</option>
                <option value="Bawah RM3,000">Bawah RM3,000</option>
                <option value="RM3,000 – RM8,000">RM3,000 – RM8,000</option>
                <option value="RM8,000 – RM15,000">RM8,000 – RM15,000</option>
                <option value="RM15,000 ke atas">RM15,000 ke atas</option>
              </select>
            </div>

            <div>
              <label htmlFor="enquiry-message" className="block text-xs font-semibold text-neutral-300 mb-2">
                Pertanyaan / Keperluan Projek <span className="text-rose-400">*</span>
              </label>
              <textarea
                id="enquiry-message"
                rows={4}
                placeholder="Ceritakan serba ringkas tentang sistem yang anda perlukan, masalah yang ingin diselesaikan, atau soalan anda..."
                value={enquiryMessage}
                onChange={(e) => setEnquiryMessage(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-neutral-950 border border-neutral-800 text-sm text-neutral-100 placeholder-neutral-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition resize-y"
              />
            </div>

            {enquiryError && (
              <p className="text-xs text-rose-400 font-medium">{enquiryError}</p>
            )}

            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <p className="text-xs text-neutral-400">
                Mesej anda akan dibuka terus di aplikasi WhatsApp (<span className="text-neutral-200 font-mono">{profileInfo.phone}</span>).
              </p>
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition shadow-lg shadow-emerald-600/25 flex items-center justify-center gap-2 cursor-pointer shrink-0"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Hantar ke WhatsApp</span>
              </button>
            </div>
          </form>

          {/* Direct Contact Links */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profileInfo.email}`}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-xs sm:text-sm transition shadow-lg shadow-indigo-600/25 flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>{profileInfo.email}</span>
            </a>
            <a
              href={`https://wa.me/6${profileInfo.phone.replace(/-/g, "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 border border-emerald-500/30 text-emerald-300 hover:text-white font-medium text-xs sm:text-sm transition flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp Terus ({profileInfo.phone})</span>
            </a>
            <a
              href="https://github.com/faizzuddin0215"
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white font-medium text-xs sm:text-sm transition flex items-center gap-2"
            >
              <GithubIcon className="w-4 h-4" />
              <span>GitHub: @faizzuddin0215</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-neutral-800/80 py-8 bg-neutral-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <div>
            © 2026 Faizzuddin. Dibina dengan Next.js & Tailwind CSS.
          </div>
          <div className="flex items-center gap-6">
            <a href="#projects" className="hover:text-neutral-300 transition">
              Projek
            </a>
            <a href="#packages" className="hover:text-neutral-300 transition">
              Pakej
            </a>
            <a
              href="#experience"
              onClick={() => setShowExperience(true)}
              className="hover:text-neutral-300 transition"
            >
              Pengalaman
            </a>
            <a href="#skills" className="hover:text-neutral-300 transition">
              Kemahiran
            </a>
            <a href="https://github.com/faizzuddin0215" className="hover:text-neutral-300 transition">
              GitHub
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
