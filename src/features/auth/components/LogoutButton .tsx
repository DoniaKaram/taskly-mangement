
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { LogOut } from "lucide-react";
import { logoutAction } from "../actions/logout.action";

type LogoutButtonProps = {
  collapsed?: boolean;
  onSuccess?: () => void;
  className?: string;
};

export default function LogoutButton({
  collapsed = false,
  onSuccess,
  className = "",
}: LogoutButtonProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleLogout() {
    if (loading) return;

    setLoading(true);
    setError("");

    try {
      const result = await logoutAction();

      if (!result.success) {
        setError(result.message);
        return;
      }

      onSuccess?.();
      router.replace("/Login");
      router.refresh();
    } catch {
      setError("Logout failed, please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={handleLogout}
        disabled={loading}
        title={collapsed ? "Logout" : undefined}
        className={`${className} disabled:cursor-not-allowed disabled:opacity-60`}
      >
        <LogOut size={15} />

        {!collapsed && (
          <span>{loading ? "Logging out..." : "Logout"}</span>
        )}
      </button>

      {error && (
        <div
          role="alert"
          className="fixed right-4 top-4 z-[100] rounded-lg bg-red-600 px-4 py-3 text-sm text-white shadow-lg"
        >
          {error}
        </div>
      )}
    </>
  );
}
