"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export interface ProjectItem {
  id: string | number;
  name: string;
  description?: string | null;
  created_at: string | Date;
  epics_count?: number;
  tasks_count?: number;
  members_count?: number;
}

interface ProjectsClientProps {
  mode: "error" | "list";
  projects?: ProjectItem[];
}

const ITEMS_PER_PAGE = 5; 

export default function Pagination({
  mode,
  projects = [],
}: ProjectsClientProps) {
  const router = useRouter();
  const [currentPage, setCurrentPage] = useState(1);

  if (mode === "error") {
    return (
      <button
        type="button"
        onClick={() => router.refresh()}
        className="mt-6 inline-flex items-center justify-center rounded-lg bg-[#081736] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#112754] cursor-pointer"
      >
        Retry Connection
      </button>
    );
  }

  const totalPages = Math.max(1, Math.ceil(projects.length / ITEMS_PER_PAGE));
  const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
  const visibleProjects = projects.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const goToPage = (page: number) => {
    const clamped = Math.min(Math.max(1, page), totalPages);
    setCurrentPage(clamped);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };


  const getPageItems = (): (number | "ellipsis")[] => {
    if (totalPages <= 5) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }

    if (currentPage <= 3) {
      return [1, 2, 3, "ellipsis", totalPages];
    }

    if (currentPage >= totalPages - 2) {
      return [1, "ellipsis", totalPages - 2, totalPages - 1, totalPages];
    }

    return [1, "ellipsis", currentPage, "ellipsis", totalPages];
  };

  return (
    <>
      <div className="grid grid-cols-4 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <div
            key={project.id}
            className="group flex flex-col justify-between rounded-xl border border-[#edf1f7] bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition hover:-translate-y-0.5 hover:border-[#dbe3f0] hover:shadow-[0_8px_24px_rgba(15,23,42,0.06)]"
          >
            <div>
              <Link href={`/project/${project.id}/epics`}>
                <h2 className="truncate text-base font-bold text-[#001848] transition group-hover:text-[#0553c9]">
                  {project.name}
                </h2>
              </Link>

              <p className="mt-2.5 line-clamp-3 min-h-[60px] text-[13px] leading-5 text-[#001848]">
                {project.description || "No description available."}
              </p>

          
              <div className="mt-5 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-b border-[#f1f5f9] pb-4 text-[12px] font-medium text-[#1e293b]">
                <Link
                  href={`/project/${project.id}/epics`}
                  className="inline-flex items-center gap-1.5 transition hover:text-[#001848]"
                >
                  <svg
                    className="h-3.5 w-3.5 text-[#001848]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <rect x="3" y="3" width="6" height="6" rx="1" />
                    <rect x="15" y="15" width="6" height="6" rx="1" />
                    <path d="M9 6h3a2 2 0 0 1 2 2v10" />
                  </svg>
                  <span>Epics</span>
                </Link>

                <Link
                  href={`/project/${project.id}/tasks`}
                  className="inline-flex items-center gap-1.5 transition text-[#001848]"
                >
                  <svg
                    className="h-3.5 w-3.5 text-[#001848]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <line x1="9" y1="6" x2="20" y2="6" />
                    <line x1="9" y1="12" x2="20" y2="12" />
                    <line x1="9" y1="18" x2="20" y2="18" />
                    <circle cx="5" cy="6" r="1" fill="currentColor" />
                    <circle cx="5" cy="12" r="1" fill="currentColor" />
                    <circle cx="5" cy="18" r="1" fill="currentColor" />
                  </svg>
                  <span>Tasks</span>
                </Link>

                <Link
                  href={`/project/${project.id}/members`}
                  className="inline-flex items-center gap-1.5 transition hover:text-[#001848]"
                >
                  <svg
                    className="h-3.5 w-3.5 text-[#001848]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span>Members</span>
                </Link>

                <Link
                  href={`/project/${project.id}/edit`}
                  className="inline-flex items-center gap-1.5 transition hover:text-[#001848]"
                >
                  <svg
                    className="h-3.5 w-3.5 text-[#001848 ]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                  >
                    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
                    <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
                  </svg>
                  <span className="text-[#001848]">Edit</span>
                </Link>
              </div>
            </div>

   
            <div className="mt-4 flex items-center justify-between">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-[#94a3b8]">
                CREATED AT
              </span>
              <span className="text-xs font-medium text-[#334155]">
                {new Intl.DateTimeFormat("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                }).format(new Date(project.created_at))}
              </span>
            </div>
          </div>
        ))}


        <Link
          href="/project/add"
          className="flex min-h-[228px] flex-col items-center justify-center rounded-xl border border-dashed border-[#cbd5e1] bg-[#f8fafc]/60 p-6 text-center transition hover:border-[#0553c9] hover:bg-[#f0f6ff]"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-[#e2e8f0]/80 text-[#334155]">
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <circle cx="12" cy="12" r="9" />
              <line x1="12" y1="8" x2="12" y2="16" />
              <line x1="8" y1="12" x2="16" y2="12" />
            </svg>
          </div>
          <span className="text-xs font-semibold uppercase tracking-wider text-[#475569]">
            ADD PROJECT
          </span>
        </Link>
      </div>


      {totalPages > 1 && (
        <nav
          aria-label="Projects pagination"
          className="mt-10 flex items-center justify-end gap-1.5"
        >
          <button
            type="button"
            onClick={() => goToPage(currentPage - 1)}
            disabled={currentPage === 1}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e2e8f0] bg-white text-xs text-[#475569] transition hover:bg-[#f1f5f9] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            aria-label="Previous page"
          >
            &lsaquo;
          </button>

          {getPageItems().map((item, idx) =>
            item === "ellipsis" ? (
              <span
                key={`ellipsis-${idx}`}
                className="flex h-8 w-8 items-center justify-center text-xs text-[#64748b]"
              >
                ...
              </span>
            ) : (
              <button
                key={item}
                type="button"
                onClick={() => goToPage(item)}
                className={`flex h-8 w-8 items-center justify-center rounded-md text-xs font-semibold transition cursor-pointer ${
                  currentPage === item
                    ? "bg-[#081736] text-white"
                    : "border border-[#e2e8f0] bg-white text-[#334155] hover:bg-[#f1f5f9]"
                }`}
              >
                {item}
              </button>
            )
          )}

          <button
            type="button"
            onClick={() => goToPage(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="flex h-8 w-8 items-center justify-center rounded-md border border-[#e2e8f0] bg-white text-xs text-[#475569] transition hover:bg-[#f1f5f9] disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
            aria-label="Next page"
          >
            &rsaquo;
          </button>
        </nav>
      )}
    </>
  );
}