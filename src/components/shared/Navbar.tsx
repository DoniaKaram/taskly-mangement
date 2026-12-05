"use client";


import { Menu } from "lucide-react";
import type { AuthenticatedUser } from "../../features/auth/services/user.service";

type NavbarProps = {
  user: AuthenticatedUser;
  onMenuClick: () => void;
  collapsed: boolean;
};

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) return "?";

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return (
    words[0][0] + words[words.length - 1][0]
  ).toUpperCase();
}

export default function Navbar({ user,
  onMenuClick,
  collapsed,
 }: NavbarProps) {
  return (
    <header className={`fixed right-0 top-0 z-30 flex h-16 items-center justify-between border-b border-[#E9EBF2] bg-white px-4 md:px-6 transition-all duration-300 ${
  collapsed
    ? "lg:left-16 lg:w-[calc(100%-4rem)]"
    : "lg:left-60 lg:w-[calc(100%-15rem)]"
} w-full`}>

      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        className="rounded-md p-2 text-[#041B3C] hover:bg-[#F1F3FF] lg:hidden"
      >
        <Menu size={22} />
      </button>

      <div className="ml-auto flex min-w-0 items-center gap-3">
        <div className="min-w-0 text-right">
          <p className="truncate text-xs font-semibold text-[#041B3C]">
            {user.name || "User"}
          </p>

          <p className="truncate text-[10px] text-[#64748B]">
            {user.jobTitle || "No job title"}
          </p>
        </div>

        <div
          aria-label={`User initials: ${getInitials(user.name)}`}
          className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#041B3C] text-xs font-bold text-white"
        >
          {getInitials(user.name)}
        </div>
      </div>
    </header>
  );
}
