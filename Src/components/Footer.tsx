
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Mail,
  Phone,
  MapPin,
  ArrowUpRight,
} from "lucide-react";

export default function Footer() {
  const [year, setYear] = useState("");

  useEffect(() => {
    setYear(new Date().getFullYear().toString());
  }, []);

  return (
    <footer className="relative overflow-hidden bg-[#17263A] text-white pt-20">

      {/* Background Decoration */}
      <div className="absolute -top-40 -right-32 w-96 h-96 rounded-full bg-white/5 blur-3xl" />
      <div className="absolute -bottom-40 -left-32 w-96 h-96 rounded-full bg-[#DCE6F2]/10 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">

          {/* Brand */}
          <div>

            <h2 className="text-3xl font-sans font-extrabold tracking-[5px]">
              JAMAL
            </h2>

            <p className="text-[10px] tracking-[4px] text-[#DCE6F2] mt-2 font-semibold">
              FASHION HOUSE
            </p>

            <p className="text-sm text-white/65 leading-7 mt-6 max-w-xs">
              Discover your style with Jamal Store. Quality fashion,
              timeless designs, and a better shopping experience.
            </p>

            {/* Social Links */}
            <div className="flex gap-3 mt-7">

              {["Facebook", "Instagram", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  aria-label={social}
                  className="w-10 h-10 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm flex items-center justify-center text-[10px] font-bold text-white/70 hover:bg-white hover:text-[#243E63] hover:-translate-y-1 hover:border-white transition-all duration-300"
                >
                  {social === "Facebook"
                    ? "F"
                    : social === "Instagram"
                    ? "IG"
                    : "X"}
                </a>
              ))}

            </div>
          </div>

          {/* Quick Links */}
          <div>

            <h3 className="text-sm tracking-[2px] font-bold mb-7">
              QUICK LINKS
            </h3>

            <ul className="space-y-4 text-sm text-white/65">

              {[
                ["Home", "/"],
                ["Shop", "/products"],
                ["Men", "/products?category=men"],
                ["Women", "/products?category=women"],
                ["Accessories", "/products?category=accessories"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 hover:text-white hover:translate-x-1 transition-all duration-300 group"
                  >
                    {name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 transition"
                    />
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* Customer Support */}
          <div>

            <h3 className="text-sm tracking-[2px] font-bold mb-7">
              CUSTOMER CARE
            </h3>

            <ul className="space-y-4 text-sm text-white/65">

              {[
                ["Contact Us", "/contact"],
                ["About Us", "/about"],
                ["Shipping Policy", "/shipping"],
                ["Return Policy", "/returns"],
                ["Privacy Policy", "/privacy"],
              ].map(([name, href]) => (
                <li key={name}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2 hover:text-white hover:translate-x-1 transition-all duration-300 group"
                  >
                    {name}
                    <ArrowUpRight
                      size={13}
                      className="opacity-0 group-hover:opacity-100 transition"
                    />
                  </Link>
                </li>
              ))}

            </ul>
          </div>

          {/* Contact */}
          <div>

            <h3 className="text-sm tracking-[2px] font-bold mb-7">
              GET IN TOUCH
            </h3>

            <div className="space-y-5 text-sm text-white/65">

              <div className="flex gap-3 items-center group">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#243E63] transition-all duration-300">
                  <Mail size={17} />
                </div>
                <span className="break-all">
                  support@jamalstore.com
                </span>
              </div>

              <div className="flex gap-3 items-center group">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#243E63] transition-all duration-300">
                  <Phone size={17} />
                </div>
                <span>+92 300 1234567</span>
              </div>

              <div className="flex gap-3 items-center group">
                <div className="w-10 h-10 shrink-0 rounded-lg bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-[#243E63] transition-all duration-300">
                  <MapPin size={17} />
                </div>
                <span>Pakistan</span>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/15 py-7 flex flex-col md:flex-row justify-between items-center gap-4">

          <p className="text-xs text-white/50">
            © {year} Jamal Store. All rights reserved.
          </p>

          <p className="text-[10px] text-white/60 tracking-[2px] font-semibold">
            MADE WITH STYLE. MADE by Zeb.
          </p>

        </div>

      </div>
    </footer>
  );
}
