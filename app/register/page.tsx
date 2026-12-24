
"use client";

import Link from "next/link";
import { useState } from "react";
import {
  User,
  Mail,
  Lock,
  Phone,
  MapPin,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { API_BASE_URL } from "../../Src/lib/api";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/register`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            email,
            phone,
            city,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      alert("Account created successfully!");

      setName("");
      setEmail("");
      setPhone("");
      setCity("");
      setPassword("");
      setConfirmPassword("");

    } catch (error) {
      console.error("Registration Error:", error);
      alert("Server connection failed!");
    }
  };

  return (
    <main className="grid min-h-screen bg-white lg:grid-cols-2">

      {/* LEFT IMAGE SECTION */}
      <section className="relative hidden min-h-screen overflow-hidden lg:block">

        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1483985988355-763728e1935b?w=2000&q=95')",
          }}
        />

        <div className="absolute inset-0 bg-[#14263D]/50" />

        <div className="relative z-10 flex h-full flex-col justify-between p-12 xl:p-16">

          <Link href="/" className="w-fit text-white">
            <h1 className="font-serif text-4xl font-bold tracking-[7px]">
              JAMAL
            </h1>
            <p className="mt-1 text-center text-[9px] tracking-[5px] text-white/75">
              FASHION HOUSE
            </p>
          </Link>

          <div className="max-w-lg pb-10 text-white">

            <span className="mb-6 inline-block border border-white/50 px-4 py-2 text-[10px] tracking-[4px]">
              JOIN OUR COMMUNITY
            </span>

            <h2 className="font-serif text-5xl leading-tight xl:text-7xl">
              Your Style.
              <br />
              Your Story.
              <br />
              <span className="italic text-[#DCE6F2]">
                Your Identity.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/80">
              Create your account and explore premium
              collections designed for your everyday elegance.
            </p>
          </div>

          <p className="text-[10px] tracking-[3px] text-white/70">
            JAMAL FASHION HOUSE — 2026
          </p>
        </div>
      </section>

      {/* RIGHT REGISTER SECTION */}
      <section className="flex min-h-screen items-center justify-center bg-white px-5 py-10 sm:px-10 lg:px-12">

        <div className="w-full max-w-[470px]">

          {/* Mobile Logo */}
          <Link href="/" className="mb-8 block text-center lg:hidden">
            <h1 className="font-serif text-3xl font-bold tracking-[6px] text-[#243E63]">
              JAMAL
            </h1>
            <p className="mt-1 text-[8px] tracking-[4px] text-[#718096]">
              FASHION HOUSE
            </p>
          </Link>

          {/* Heading */}
          <div className="mb-7">
            <p className="mb-2 text-[10px] font-bold uppercase tracking-[4px] text-[#718096]">
              Become a Member
            </p>

            <h2 className="font-serif text-4xl text-[#17263A]">
              Create Account<span className="text-[#7894B5]">.</span>
            </h2>

            <p className="mt-3 text-sm text-[#718096]">
              Join Jamal Store and discover your style.
            </p>
          </div>

          <form onSubmit={handleRegister} className="space-y-4">

            {/* Name + Email */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-[11px] font-bold tracking-wide text-[#243E63]">
                  FULL NAME
                </label>

                <div className="flex items-center border-b-2 border-[#DCE6F2] transition focus-within:border-[#243E63]">
                  <User size={17} className="shrink-0 text-[#718096]" />

                  <input
                    type="text"
                    placeholder="Your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-[#17263A] outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-bold tracking-wide text-[#243E63]">
                  EMAIL ADDRESS
                </label>

                <div className="flex items-center border-b-2 border-[#DCE6F2] transition focus-within:border-[#243E63]">
                  <Mail size={17} className="shrink-0 text-[#718096]" />

                  <input
                    type="email"
                    placeholder="Your email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-[#17263A] outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

            </div>

            {/* Phone + City */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">

              <div>
                <label className="mb-2 block text-[11px] font-bold tracking-wide text-[#243E63]">
                  PHONE NUMBER
                </label>

                <div className="flex items-center border-b-2 border-[#DCE6F2] transition focus-within:border-[#243E63]">
                  <Phone size={17} className="shrink-0 text-[#718096]" />

                  <input
                    type="tel"
                    placeholder="03XXXXXXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-[#17263A] outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[11px] font-bold tracking-wide text-[#243E63]">
                  CITY
                </label>

                <div className="flex items-center border-b-2 border-[#DCE6F2] transition focus-within:border-[#243E63]">
                  <MapPin size={17} className="shrink-0 text-[#718096]" />

                  <input
                    type="text"
                    placeholder="Your city"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="w-full bg-transparent px-3 py-3 text-sm text-[#17263A] outline-none placeholder:text-gray-400"
                  />
                </div>
              </div>

            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-[11px] font-bold tracking-wide text-[#243E63]">
                PASSWORD
              </label>

              <div className="flex items-center border-b-2 border-[#DCE6F2] transition focus-within:border-[#243E63]">
                <Lock size={17} className="shrink-0 text-[#718096]" />

                <input
                  type="password"
                  placeholder="Create password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#17263A] outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="mb-2 block text-[11px] font-bold tracking-wide text-[#243E63]">
                CONFIRM PASSWORD
              </label>

              <div className="flex items-center border-b-2 border-[#DCE6F2] transition focus-within:border-[#243E63]">
                <Lock size={17} className="shrink-0 text-[#718096]" />

                <input
                  type="password"
                  placeholder="Confirm password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  required
                  className="w-full bg-transparent px-3 py-3 text-sm text-[#17263A] outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="mt-3 flex w-full items-center justify-center gap-3 bg-[#243E63] py-4 text-xs font-bold tracking-[3px] text-white transition hover:bg-[#17263A]"
            >
              CREATE ACCOUNT
              <ArrowRight size={16} />
            </button>

          </form>

          {/* Login Link */}
          <div className="mt-6 border-t border-[#EDF1F6] pt-5 text-center">
            <p className="text-sm text-[#718096]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-bold text-[#243E63] hover:underline"
              >
                Login
              </Link>
            </p>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-[10px] tracking-wide text-[#8A99AA]">
            <ShieldCheck size={15} />
            YOUR INFORMATION IS SECURE
          </div>

        </div>
      </section>

    </main>
  );
}
