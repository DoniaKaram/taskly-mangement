
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

import { supabase } from "../../lib/supabase/client";
import {
  getAuthenticatedUser,
  type AuthenticatedUser,
} from "../..//features/auth/services/user.service";

import Navbar from "../shared/Navbar";
import Sidebar from "../shared/SideBar";
import MobileSidebar from "../shared/MobileSidebar";
import BottomNavigation from "../shared/BottomNavigation";

type Props = {
  children: React.ReactNode;
};

export default function AuthenticatedLayout({ children }: Props) {
  const router = useRouter();

  const [user, setUser] = useState<AuthenticatedUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState("");

  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  async function loadUser() {
    setLoading(true);
    setApiError("");

    try {
      const { data, error } = await supabase.auth.getSession();

      if (error || !data.session) {
        router.replace("/login");
        return;
      }

      const authenticatedUser = await getAuthenticatedUser();

      setUser(authenticatedUser);
    } catch (error) {
      const status =
        typeof error === "object" &&
        error !== null &&
        "status" in error
          ? error.status
          : undefined;

      if (status === 401) {
        router.replace("/login");
      } else {
        setApiError(
          error instanceof Error
            ? error.message
            : "Failed to load user information."
        );
      }
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadUser();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        router.replace("/login");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [router]);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAFAFA]">
        <p className="text-sm text-[#35496C]">
          Loading your workspace...
        </p>
      </div>
    );
  }

  if (apiError) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-[#FAFAFA] px-5">
        <p role="alert" className="text-center text-sm text-red-500">
          {apiError}
        </p>

        <button
          type="button"
          onClick={loadUser}
          className="rounded-md bg-[#064CC4] px-5 py-2 text-sm text-white"
        >
          Try Again
        </button>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F8F9FF]">
      <Sidebar
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed(!collapsed)}
      />

      <Navbar
        user={user}
        collapsed={collapsed}
        onMenuClick={() => setMobileOpen(true)}
      />

      <MobileSidebar
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />

      <div
        className={`min-h-screen pt-16 pb-20 transition-all duration-300 lg:pb-8 ${
          collapsed ? "lg:ml-16" : "lg:ml-60"
        }`}
      >
        <main className="min-h-[calc(100vh-4rem)] p-4 md:p-6">
          {children}
        </main>
      </div>

      <BottomNavigation />
    </div>
  );
}
