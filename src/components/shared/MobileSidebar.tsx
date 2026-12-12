"use client";

import Link from "next/link";
import LogoutButton from "@/features/auth/components/LogoutButton ";

import {
  X,
  Folder,
  ChartNoAxesColumn,
  ListTodo,
  Users,
  FileText,
  LayoutDashboard,
} from "lucide-react";

type MobileSidebarProps = {
  open: boolean;
  onClose: () => void;
};

const links = [
  { label: "Projects", href: "/project", icon: Folder },
  { label: "My Statistics", href: "/statistics", icon: ChartNoAxesColumn },
  { label: "Epics", href: "/project/epics", icon: LayoutDashboard },
  { label: "Tasks", href: "/project/tasks", icon: ListTodo },
  { label: "Members", href: "/project/members", icon: Users },
  { label: "Details", href: "/project/details", icon: FileText },
];

export default function MobileSidebar({ open, onClose }: MobileSidebarProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute inset-0 bg-black/40"
      />

      <aside className="absolute top-0 left-0 flex h-full w-72 max-w-[85vw] flex-col bg-[#F0F2FF] shadow-xl">
        <div className="flex h-16 items-center justify-between border-b border-[#E5E8F2] px-5">
          <span className="text-sm font-bold text-[#041B3C]">◈ TASKLY</span>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="rounded-md p-2 text-[#041B3C] hover:bg-[#E1E7FF]"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="flex-1 space-y-2 overflow-y-auto p-3">
          {links.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className="flex items-center gap-3 rounded-md px-3 py-3 text-sm text-[#35496C] hover:bg-[#DCE5FF]"
              >
                <Icon size={17} />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#E5E8F2] p-4">
          <LogoutButton collapsed={false} className="flex w-full items-center gap-3 rounded-md px-3 py-2 text-xs text-red-500 hover:bg-red-50" />
        </div>
      </aside>
    </div>
  );
}
