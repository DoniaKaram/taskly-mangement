"use client";

import { Menu } from "lucide-react";

type NavbarProps = {
  onMenuClick: () => void;
  collapsed: boolean;
};

function getInitials(name: string) {
  const words = name.trim().split(/\s+/).filter(Boolean);

  if (words.length === 0) return "?";

  if (words.length === 1) {
    return words[0].slice(0, 2).toUpperCase();
  }

  return (words[0][0] + words[words.length - 1][0]).toUpperCase();
}

export default function Navbar({ onMenuClick, collapsed }: NavbarProps) {
  return (
    <header
      className={`fixed top-0 right-0 z-30 flex h-16 items-center justify-between border-b border-[#E9EBF2] bg-white px-4 transition-all duration-300 md:px-6 ${
        collapsed
          ? "lg:left-16 lg:w-[calc(100%-4rem)]"
          : "lg:left-60 lg:w-[calc(100%-15rem)]"
      } w-full`}
    >
      <button
        type="button"
        onClick={onMenuClick}
        aria-label="Open navigation menu"
        className="rounded-md p-2 text-[#041B3C] hover:bg-[#F1F3FF] lg:hidden"
      >
        <Menu size={22} />
      </button>
    </header>
  );
}
