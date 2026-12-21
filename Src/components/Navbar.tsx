
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAppSelector } from "../../Src/ReduxStore/hooks";
import { useAuth } from "../../app/context/AuthContext";
import Link from "next/link";

import {
  Heart,
  ShoppingBag,
  UserRound,
  Menu,
  X,
  Package,
  LogOut,
} from "lucide-react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const router = useRouter();
  const { user, logout, isLoaded } = useAuth();

  const cartItems = useAppSelector((state) => state.cart.items);

  const cartCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/products" },
    { name: "Men", href: "/products?category=men" },
    { name: "Women", href: "/products?category=women" },
    { name: "Accessories", href: "/products?category=accessories" },
  ];

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    router.push("/login");
  };

  return (
    <header className="relative z-50 w-full bg-white">

      {/* Announcement */}
      <div className="bg-[#17263A] py-2 text-center text-[9px] font-medium uppercase tracking-[3px] text-white sm:text-[10px]">
        Complimentary Shipping On Orders Above Rs. 5,000
      </div>

      {/* Main Navbar */}
      <div className="mx-auto max-w-[1450px] px-5 sm:px-8 lg:px-12">

        <div className="flex h-[76px] items-center justify-between gap-5">

          {/* Luxury Logo */}
          <Link href="/" className="group shrink-0 text-center">
            <h1 className="font-serif text-[28px] font-bold tracking-[6px] text-[#243E63] transition group-hover:text-[#49698F]">
              JAMAL
            </h1>

            <div className="mt-1 flex items-center justify-center gap-2">
              <span className="h-px w-4 bg-[#9AABC0]" />
              <p className="text-[8px] font-medium tracking-[4px] text-[#718096]">
                FASHION HOUSE
              </p>
              <span className="h-px w-4 bg-[#9AABC0]" />
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-6 lg:flex xl:gap-9">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="group relative py-3 text-[10px] font-semibold uppercase tracking-[2px] text-[#344966] transition-colors hover:text-[#243E63] xl:text-[11px]"
              >
                {link.name}

                <span className="absolute bottom-1 left-0 h-px w-0 bg-[#243E63] transition-all duration-300 group-hover:w-full" />
              </Link>
            ))}
          </nav>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-3 sm:gap-5">

            {/* User Account */}
            {isLoaded && (
              user ? (
                <div className="hidden items-center gap-2.5 sm:flex">

                  <div className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DCE6F2] bg-[#F3F6FA] text-[#243E63]">
                    <UserRound size={16} strokeWidth={1.6} />
                  </div>

                  <div className="max-w-[100px]">
                    <p className="text-[8px] uppercase tracking-[1.5px] text-[#8996A7]">
                      Welcome
                    </p>

                    <p className="truncate font-serif text-[13px] font-semibold text-[#243E63]">
                      {user.name}
                    </p>
                  </div>

                  <span className="mx-1 h-7 w-px bg-[#DCE6F2]" />

                  <button
                    onClick={handleLogout}
                    title="Logout"
                    className="flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[1px] text-[#718096] transition hover:text-red-600"
                  >
                    <LogOut size={15} strokeWidth={1.7} />
                    Logout
                  </button>

                </div>
              ) : (
                <Link
                  href="/login"
                  aria-label="Login"
                  className="flex items-center gap-2 text-[#344966] transition hover:text-[#7894B5]"
                >
                  <UserRound size={19} strokeWidth={1.5} />
                  <span className="hidden text-[10px] font-semibold uppercase tracking-[1.5px] sm:block">
                    Account
                  </span>
                </Link>
              )
            )}

            {/* Wishlist */}
            <Link
              href="/wishlist"
              aria-label="Wishlist"
              className="text-[#344966] transition hover:text-[#7894B5]"
            >
              <Heart size={19} strokeWidth={1.5} />
            </Link>

            {/* Cart */}
            <Link
              href="/cart"
              aria-label="Cart"
              className="relative flex items-center gap-2 text-[#344966] transition hover:text-[#7894B5]"
            >
              <ShoppingBag size={19} strokeWidth={1.5} />

              <span className="hidden text-[10px] font-semibold uppercase tracking-[1.5px] sm:block">
                Bag
              </span>

              <span className="absolute -right-2.5 -top-2 flex h-[17px] min-w-[17px] items-center justify-center rounded-full bg-[#243E63] px-1 text-[9px] font-bold text-white">
                {cartCount}
              </span>
            </Link>

            {/* Orders */}
            <Link
              href="/order-history"
              aria-label="Orders"
              className="hidden items-center gap-2 text-[#344966] transition hover:text-[#7894B5] sm:flex"
            >
              <Package size={18} strokeWidth={1.5} />
              <span className="text-[10px] font-semibold uppercase tracking-[1.5px]">
                Orders
              </span>
            </Link>

            {/* Mobile Menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              className="ml-1 text-[#243E63] lg:hidden"
            >
              {menuOpen ? <X size={23} /> : <Menu size={23} />}
            </button>

          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="absolute left-0 top-full w-full border-t border-[#DCE6F2] bg-white shadow-xl lg:hidden">

          <nav className="flex flex-col px-6 py-3">

            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="border-b border-[#EDF1F6] py-4 text-[11px] font-semibold uppercase tracking-[2px] text-[#243E63] transition hover:pl-2 hover:text-[#7894B5]"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href="/order-history"
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#EDF1F6] py-4 text-[11px] font-semibold uppercase tracking-[2px] text-[#243E63]"
            >
              Order History
            </Link>

            <Link
              href="/wishlist"
              onClick={() => setMenuOpen(false)}
              className="border-b border-[#EDF1F6] py-4 text-[11px] font-semibold uppercase tracking-[2px] text-[#243E63]"
            >
              Wishlist
            </Link>

            {isLoaded && (
              user ? (
                <div className="flex items-center justify-between gap-3 py-5">

                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#F3F6FA] text-[#243E63]">
                      <UserRound size={17} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-[9px] uppercase tracking-[2px] text-[#8996A7]">
                        Welcome Back
                      </p>
                      <p className="truncate font-serif text-sm font-semibold text-[#243E63]">
                        {user.name}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={handleLogout}
                    className="flex shrink-0 items-center gap-2 border border-red-100 px-3 py-2 text-[10px] font-semibold uppercase tracking-wide text-red-600 transition hover:bg-red-50"
                  >
                    <LogOut size={15} />
                    Logout
                  </button>

                </div>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setMenuOpen(false)}
                  className="py-4 text-[11px] font-semibold uppercase tracking-[2px] text-[#243E63]"
                >
                  My Account
                </Link>
              )
            )}

          </nav>
        </div>
      )}

      <div className="border-b border-[#DCE6F2]" />

    </header>
  );
}
