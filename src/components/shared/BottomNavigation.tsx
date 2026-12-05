
"use client";

import Link from "next/link";
import {
  Folder,
  ChartNoAxesColumn,
  LayoutDashboard,
  ListTodo,
  Users,
  FileText,
} from "lucide-react";

const links = [
  { label: "Projects", href: "/project", icon: Folder },
  { label: "Stats", href: "/statistics", icon: ChartNoAxesColumn },
  { label: "Epics", href: "/project/epics", icon: LayoutDashboard },
  { label: "Tasks", href: "/project/tasks", icon: ListTodo },
  { label: "Members", href: "/project/members", icon: Users },
  { label: "Details", href: "/project/details", icon: FileText },
];

export default function BottomNavigation() {
  return (
    <nav className="fixed bottom-0 left-0 z-30 grid w-full grid-cols-6 border-t border-[#E9EBF2] bg-white px-1 pb-[env(safe-area-inset-bottom)] pt-2 lg:hidden">
      {links.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className="flex min-w-0 flex-col items-center gap-1 px-0.5 py-1 text-[#35496C] hover:text-[#064CC4]"
          >
            <Icon size={18} />
            <span className="w-full truncate text-center text-[9px]">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}
