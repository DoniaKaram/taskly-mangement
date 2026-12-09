"use client";

import { useState } from "react";

import Navbar from "../shared/Navbar";
import Sidebar from "../shared/SideBar";
import MobileSidebar from "../shared/MobileSidebar";
import BottomNavigation from "../shared/BottomNavigation";

type Props = {
  children: React.ReactNode;
};

export default function AuthenticatedLayout({ children }: Props) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F8F9FF]">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
      />

      <Navbar collapsed={collapsed} onMenuClick={() => setMobileOpen(true)} />

      <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />

      <div
        className={`min-h-screen pt-16 pb-20 transition-all duration-300 lg:pb-8 ${
          collapsed ? "lg:ml-16" : "lg:ml-60"
        }`}
      >
        <main className="min-h-[calc(100vh-4rem)] p-4 md:p-6">{children}</main>
      </div>

      <BottomNavigation />
    </div>
  );
}
