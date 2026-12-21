
"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutDashboard,
  ShoppingBag,
  Package,
  Users,
  TrendingUp,
  Boxes,
  LogOut,
  Crown,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "../../app/context/AuthContext";

export default function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const { logout } = useAuth();

  const menuItems = [
    {
      name: "Dashboard",
      href: "/admin",
      icon: LayoutDashboard,
    },
    {
      name: "All Orders",
      href: "/admin/orders",
      icon: ShoppingBag,
    },
    {
      name: "Products",
      href: "/admin/products",
      icon: Package,
    },
    {
      name: "Customers",
      href: "/admin/customers",
      icon: Users,
    },
    {
      name: "Total Sales",
      href: "/admin/totalSales",
      icon: TrendingUp,
    },
    {
      name: "Products Sold",
      href: "/admin/sold-products",
      icon: Boxes,
    },
  ];

  const handleLogout = () => {
    logout();
    router.push("/login");
  };

  return (
    <aside className="w-64 min-h-screen bg-[#181512] text-[#F5E9D8] p-5 flex flex-col shrink-0 border-r border-[#493B2D]">

      {/* LOGO */}
      <div className="mb-10 px-3 pt-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-[#D6A76C]/15 border border-[#D6A76C]/40 flex items-center justify-center">
            <Crown size={23} className="text-[#D6A76C]" />
          </div>

          <div>
            <h1 className="text-xl font-serif font-bold tracking-wide text-[#D6A76C]">
              JAMAL
            </h1>
            <p className="text-[10px] tracking-[3px] text-[#A99D90]">
              FASHION HOUSE
            </p>
          </div>
        </div>

        <div className="mt-6 border-t border-[#493B2D]" />

        <p className="text-[10px] uppercase tracking-[2px] text-[#8E8174] mt-6 px-1">
          Management Panel
        </p>
      </div>

      {/* NAVIGATION */}
      <nav className="flex-1 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          const isActive =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname.startsWith(item.href);

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex items-center justify-between px-4 py-3.5 rounded-xl transition-all duration-300 ${
                isActive
                  ? "bg-[#D6A76C] text-[#181512] shadow-lg shadow-[#D6A76C]/10"
                  : "text-[#B7AA9C] hover:bg-[#30271F] hover:text-[#D6A76C]"
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon
                  size={19}
                  strokeWidth={isActive ? 2.5 : 1.8}
                  className={`transition-transform duration-300 ${
                    isActive
                      ? ""
                      : "group-hover:scale-110"
                  }`}
                />

                <span className="text-sm font-semibold tracking-wide">
                  {item.name}
                </span>
              </div>

              <ChevronRight
                size={16}
                className={`transition-all duration-300 ${
                  isActive
                    ? "opacity-100"
                    : "opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0"
                }`}
              />
            </Link>
          );
        })}
      </nav>

      {/* BOTTOM SECTION */}
      <div className="mt-8">
        <div className="border-t border-[#493B2D] mb-5" />

        <div className="bg-[#24201C] border border-[#493B2D] rounded-xl p-4 mb-4">
          <p className="text-xs text-[#D6A76C] font-semibold tracking-wide">
            JAMAL STORE
          </p>
          <p className="text-[11px] text-[#A99D90] mt-1">
            Premium Fashion Management
          </p>
        </div>

        {/* LOGOUT */}
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl text-[#C99B8C] hover:bg-[#512D28] hover:text-white transition-all duration-300 group"
        >
          <LogOut
            size={19}
            className="group-hover:-translate-x-1 transition-transform duration-300"
          />
          <span className="text-sm font-semibold tracking-wide">
            Logout
          </span>
        </button>

        <p className="text-center text-[10px] text-[#75695E] mt-5 tracking-wider">
          © 2026 JAMAL STORE
        </p>
      </div>
    </aside>
  );
}
