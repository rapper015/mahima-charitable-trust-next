"use client";

import {
  DollarSign,
  FileText,
  HeartHandshake,
  Home,
  LucideLogOut,
  Mail,
  Menu,
  Settings,
  Users,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import toast from "react-hot-toast";

export default function DashboardLayout({ children }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [user, setUser] = useState(null);
  const pathname = usePathname();

  const sidebarRef = useRef(null);
  const router = useRouter();

  const menuItems = [
    { name: "Dashboard", icon: <Home size={20} />, href: "/admin/dashboard" },
    { name: "Users", icon: <Users size={20} />, href: "/admin/users" },
    { name: "Donations", icon: <DollarSign size={20} />, href: "/admin/donation" },
    { name: "Contact", icon: <Mail size={20} />, href: "/admin/contact" },
    { name: "Weekly Message", icon: <HeartHandshake size={20} />, href: "/admin/message/weekly" },
    { name: "Reports", icon: <FileText size={20} />, href: "/admin/reports" },
    { name: "Settings", icon: <Settings size={20} />, href: "/admin/settings" },
  ];


  // ✅ Fetch user profile on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch("/api/profile");
        if (!res.ok) throw new Error("Invalid token or not logged in");

        const data = await res.json();
        setUser(data.user);
      } catch (error) {
        toast.error("Session expired or unauthorized");
        router.push("/"); // redirect to home
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [router]);


  // Close sidebar on outside click (only on mobile)
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        sidebarOpen &&
        sidebarRef.current &&
        !sidebarRef.current.contains(event.target)
      ) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [sidebarOpen]);

  const handleLogout = async () => {
    const logoutPromise = fetch('/api/auth/logout', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
    });

    toast.promise(
      logoutPromise,
      {
        loading: 'Logging you out...',
        success: 'Logged out successfully!',
        error: 'Failed to log out',
      }
    );

    try {
      const res = await logoutPromise;
      if (res.ok) {
        router.push('/');
      } else {
        const data = await res.json();
        throw new Error(data.message || 'Logout failed');
      }
    } catch (err) {
      // Optionally log or handle error
      console.error('Logout error:', err);
    }
  };

  // ⛔ Block rendering until auth check finishes
  if (loading) return null;

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        ref={sidebarRef}
        className={`bg-white w-64 p-6 shadow-lg fixed md:static z-40 top-0 bottom-0 transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } md:translate-x-0`}
      >
        <div className="text-primary text-2xl font-bold mb-10">KGM Admin</div>
        <nav className="space-y-4">
          {menuItems.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2 rounded-md font-medium transition
                    ${isActive ? 'bg-gray-200 text-primary' : 'text-gray-700 hover:text-primary'}`}
              >
                {item.icon}
                {item.name}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 bg-gray-50 min-h-screen">
        {/* Header */}
        <header className="bg-white shadow px-6 py-4 flex justify-between items-center sticky top-0 z-30">
          <button
            className="md:hidden text-primary"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            <Menu size={24} />
          </button>

          <div className="flex w-full items-center justify-end gap-4">
            <span className="text-gray-700 font-medium">{loading ? 'Loading username' : `Hi, ${user?.userName}`}</span>
            <button onClick={handleLogout} title="Logout" className="text-red-500 hover:text-red-600 cursor-pointer">
              <LucideLogOut size={20} />
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">{children}</main>
      </div>
    </div>
  );
}
