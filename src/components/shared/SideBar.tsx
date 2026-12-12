"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/features/auth/components/LogoutButton ";                            
import {
  LayoutDashboard,
  Folder,
  ChartNoAxesColumn,
  ListTodo,
  Users,
  FileText,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  LogOut,
} from "lucide-react";

type SidebarProps = {
  collapsed: boolean;
  onToggleCollapse: () => void;
};



export default function Sidebar({ collapsed, onToggleCollapse }: SidebarProps) {
  const pathname = usePathname();

const projectId = pathname.match(
  /^\/project\/([^/]+)(?:\/|$)/
)?.[1];

const isInsideProject =
  !!projectId && projectId !== "add";

const projectLinks = projectId
  ? [
      {
        label: "Tasks",
        href: `/project/${projectId}/tasks`,
        icon: ListTodo,
      },
      {
        label: "Members",
        href: `/project/${projectId}/members`,
        icon: Users,
      },
      {
        label: "Epics",
        href: `/project/${projectId}/epics`,
        icon: LayoutDashboard,
      },
      {
        label: "Details",
        href: `/project/${projectId}/edit`,
        icon: FileText,
      },
    ]
  : [];

  const [accordionOpen, setAccordionOpen] = useState(true);
  const [projectPopupOpen, setProjectPopupOpen] = useState(false);

  const popupRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        popupRef.current &&
        !popupRef.current.contains(event.target as Node)
      ) {
        setProjectPopupOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

const navClass = (href: string) =>
  `flex items-center gap-3 rounded-md px-3 py-2 text-xs transition ${
    pathname === href || pathname.startsWith(`${href}/`)
      ? "bg-[#DCE5FF] font-semibold text-[#041B3C]"
      : "text-[#35496C] hover:bg-[#E8EDFF]"
  }`;


  return (
    <aside
      className={`fixed top-0 left-0 z-40 hidden h-screen flex-col border-r border-[#E9EBF2] bg-[#F0F2FF] transition-all duration-300 lg:flex ${
        collapsed ? "w-16" : "w-60"
      }`}
    >
      {/* Logo */}
      <div className="flex h-16 items-center px-5">
        <Link
          href="/project"
          className="flex items-center gap-2 text-sm font-bold text-[#041B3C]"
        >
          <LayoutDashboard size={17} />
          {!collapsed && <span>TASKLY</span>}
        </Link>
      </div>

  
      <nav className="flex-1 space-y-2 overflow-y-auto px-3">
        <Link
          href="/project"
          title={collapsed ? "Projects" : undefined}
          className={navClass("/project")}
        >
          <Folder size={16} className="shrink-0" />
          {!collapsed && <span>Projects</span>}
        </Link>

        <Link
          href="/statistics"
          title={collapsed ? "My Statistics" : undefined}
          className={navClass("/statistics")}
        >
          <ChartNoAxesColumn size={16} className="shrink-0" />
          {!collapsed && <span>My Statistics</span>}
        </Link>
{isInsideProject && (
 <div className="relative" ref={popupRef}>
          {collapsed ? (
            <button
              type="button"
              title="Current Active Project"
              onClick={() => setProjectPopupOpen(!projectPopupOpen)}
              className="flex w-full items-center justify-center rounded-md px-3 py-2 text-[#35496C] hover:bg-[#E8EDFF]"
            >
              <Folder size={16} />
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => setAccordionOpen(!accordionOpen)}
                className="flex w-full items-center justify-between rounded-md bg-[#DCE5FF] px-3 py-2 text-xs font-medium text-[#041B3C]"
              >
                <span className="flex items-center gap-3">
                  <Folder size={16} />
                  <span>Current Active Project</span>
                </span>

                <ChevronDown
                  size={14}
                  className={`transition-transform ${
                    accordionOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {accordionOpen && (
                <div className="mt-1 space-y-1 rounded-md bg-white/70 p-1">
                  {projectLinks.map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={navClass(item.href)}
                      >
                        <Icon size={14} className="shrink-0" />
                        <span>{item.label}</span>
                      </Link>
                    );
                  })}
                </div>
              )}
            </>
          )}

          {collapsed && projectPopupOpen && (
            <div className="absolute top-0 left-14 z-50 w-48 rounded-lg border border-[#E5E7EB] bg-white p-2 shadow-lg">
              <p className="px-2 py-2 text-xs font-semibold text-[#041B3C]">
                Current Active Project
              </p>

              {projectLinks.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setProjectPopupOpen(false)}
                    className={navClass(item.href)}
                  >
                    <Icon size={14} />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
)}
       
      </nav>

      <div className="space-y-2 border-t border-[#E5E8F2] p-3">
        <button
          type="button"
          onClick={onToggleCollapse}
          className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-xs text-[#35496C] hover:bg-[#E8EDFF]"
        >
          {collapsed ? (
            <ChevronRight size={16} />
          ) : (
            <>
              <ChevronLeft size={16} />
              <span>Collapse</span>
            </>
          )}
        </button>
<LogoutButton
  collapsed={collapsed}
  className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-xs text-red-500 hover:bg-red-50"
/>
      </div>
    </aside>
  );
}
