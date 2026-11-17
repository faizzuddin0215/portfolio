"use client";

import React, { useState, useMemo } from "react";
import {
  projectsData,
  skillsData,
  Project,
} from "@/data/projects";
import {
  Code2,
  Layers,
  Database,
  ExternalLink,
  Mail,
  Search,
  Sparkles,
  Server,
  Smartphone,
  CheckCircle2,
  Workflow,
  X,
  ChevronRight,
  Send,
  Globe,
  Terminal,
  ShieldCheck,
  Calendar,
  Building2,
  ShoppingBag,
  Zap,
} from "lucide-react";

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

export default function PortfolioHome() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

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
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-indigo-700 flex items-center justify-center font-bold text-white shadow-lg shadow-indigo-500/25 ring-1 ring-white/20">
              F
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-neutral-100 tracking-tight">Faizzuddin</span>
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Available for Work
                </span>
              </div>
              <p className="text-xs text-neutral-400">Full-Stack Solutions Engineer</p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-neutral-300">
            <a href="#projects" className="hover:text-white transition-colors">
              Projek ({projectsData.length})
            </a>
            <a href="#skills" className="hover:text-white transition-colors">
              Kemahiran
            </a>
            <a href="#deploy" className="hover:text-white transition-colors">
              Hosting Percuma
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
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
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
            Hai, saya <strong className="text-neutral-200">Faizzuddin</strong>. Berpengalaman membina
            ekosistem perisian menyeluruh — daripada sistem SaaS berbilang cawangan, integrasi
            tempahan KLIA bersama gerbang pembayaran tempatan (Billplz), sehingga ke sistem
            kawalan inventori, perakaunan POS, dan aplikasi mudah alih hibrid.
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
              href="#deploy"
              className="px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white font-medium text-sm transition flex items-center gap-2"
            >
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Deploy Percuma di Vercel</span>
            </a>
          </div>

          {/* Quick Metrics Bar */}
          <div className="mt-14 pt-10 border-t border-neutral-800/60 grid grid-cols-2 md:grid-cols-4 gap-6 text-left">
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80">
              <div className="text-2xl font-bold text-indigo-400">13+</div>
              <div className="text-xs text-neutral-400 mt-1 font-medium">Sistem Pengeluaran & Bisnes</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80">
              <div className="text-2xl font-bold text-sky-400">4 Domain</div>
              <div className="text-xs text-neutral-400 mt-1 font-medium">SaaS, Tempahan, ERP & Kios</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80">
              <div className="text-2xl font-bold text-emerald-400">100%</div>
              <div className="text-xs text-neutral-400 mt-1 font-medium">Sedia Deploy Percuma (RM0)</div>
            </div>
            <div className="p-4 rounded-xl bg-neutral-900/40 border border-neutral-800/80">
              <div className="text-2xl font-bold text-purple-400">Full-Stack</div>
              <div className="text-xs text-neutral-400 mt-1 font-medium">Laravel & Next.js Ecosystem</div>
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
                onClick={() => setSelectedProject(project)}
                className="group cursor-pointer rounded-2xl bg-neutral-900/60 hover:bg-neutral-900 border border-neutral-800 hover:border-indigo-500/50 p-6 flex flex-col justify-between transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/5 hover:-translate-y-1 relative"
              >
                <div>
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
            <div className="mt-8 flex items-center justify-end gap-3">
              <button
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2 rounded-xl text-xs font-medium bg-neutral-800 hover:bg-neutral-700 text-neutral-300 transition"
              >
                Tutup
              </button>
              {selectedProject.githubUrl && (
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 rounded-xl text-xs font-medium bg-indigo-600 hover:bg-indigo-500 text-white transition flex items-center gap-1.5"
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

      {/* Free Hosting & Deployment Guide Section */}
      <section id="deploy" className="py-16 border-t border-neutral-800/60 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-b from-neutral-900 via-neutral-900/90 to-neutral-950 border border-neutral-800 p-8 sm:p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 blur-3xl rounded-full pointer-events-none" />

          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-medium mb-4">
              <Zap className="w-3.5 h-3.5" />
              100% Percuma Selamanya (RM0 Hosting)
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Panduan Push Portfolio ke Hosting Percuma (Vercel)
            </h2>
            <p className="mt-3 text-sm text-neutral-300 leading-relaxed">
              Portfolio ini dibina menggunakan <strong>Next.js 16 + Tailwind CSS</strong> dengan
              kompilasi statik optimum. Anda boleh terus push ke akaun GitHub anda dan menghubungkannya
              ke <strong>Vercel</strong> secara percuma dengan sijil SSL dan domain percuma.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-neutral-950/80 border border-neutral-800">
              <div className="w-8 h-8 rounded-lg bg-indigo-900/50 text-indigo-400 font-bold text-xs flex items-center justify-center mb-3">
                1
              </div>
              <h4 className="text-sm font-semibold text-white">Buat Repo di GitHub</h4>
              <p className="text-xs text-neutral-400 mt-1">
                Cipta repositori baharu di GitHub (cth: <code>portfolio</code>).
              </p>
              <div className="mt-3 p-2.5 rounded-lg bg-neutral-900 font-mono text-[11px] text-neutral-300 border border-neutral-800 leading-relaxed">
                git remote add origin https://github.com/faizzuddin0215/portfolio.git<br />
                git push -u origin main
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-950/80 border border-neutral-800">
              <div className="w-8 h-8 rounded-lg bg-indigo-900/50 text-indigo-400 font-bold text-xs flex items-center justify-center mb-3">
                2
              </div>
              <h4 className="text-sm font-semibold text-white">Sambung ke Vercel</h4>
              <p className="text-xs text-neutral-400 mt-1">
                Buka <strong>vercel.com</strong> (log masuk guna GitHub), klik <strong>Add New Project</strong>, dan pilih repo portfolio.
              </p>
              <div className="mt-3 text-xs text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>Zero-config auto detection</span>
              </div>
            </div>

            <div className="p-5 rounded-2xl bg-neutral-950/80 border border-neutral-800">
              <div className="w-8 h-8 rounded-lg bg-indigo-900/50 text-indigo-400 font-bold text-xs flex items-center justify-center mb-3">
                3
              </div>
              <h4 className="text-sm font-semibold text-white">Klik Deploy (1 Minit)</h4>
              <p className="text-xs text-neutral-400 mt-1">
                Vercel akan bina projek secara automatik dan berikan domain percuma seperti{" "}
                <code>faiz.vercel.app</code>.
              </p>
              <div className="mt-3 text-xs text-sky-400 flex items-center gap-1.5">
                <Globe className="w-4 h-4" />
                <span>Percuma Custom Domain & SSL</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 border-t border-neutral-800/60 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-xl mx-auto">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 text-indigo-400 border border-indigo-500/30 flex items-center justify-center mx-auto mb-4">
            <Send className="w-5 h-5" />
          </div>
          <h2 className="text-3xl font-bold text-white tracking-tight">Mari Bekerjasama</h2>
          <p className="text-neutral-400 text-sm mt-3 leading-relaxed">
            Mencari pembangun yang boleh merealisasikan idea perisian anda menjadi sistem yang stabil,
            pantas, dan menjana pulangan? Sila hubungi saya melalui emel atau GitHub.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="mailto:faizzuddin0215@gmail.com"
              className="px-6 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-medium text-sm transition shadow-lg shadow-indigo-600/25 flex items-center gap-2"
            >
              <Mail className="w-4 h-4" />
              <span>faizzuddin0215@gmail.com</span>
            </a>
            <a
              href="https://github.com/faizzuddin0215"
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300 hover:text-white font-medium text-sm transition flex items-center gap-2"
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
            <a href="#skills" className="hover:text-neutral-300 transition">
              Kemahiran
            </a>
            <a href="#deploy" className="hover:text-neutral-300 transition">
              Deploy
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
