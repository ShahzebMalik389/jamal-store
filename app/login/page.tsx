
"use client";

import Link from "next/link";
import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Mail, Lock, ArrowRight, ShieldCheck } from "lucide-react";
import { useAuth } from "../../app/context/AuthContext";
import { API_BASE_URL } from "../../Src/lib/api";

function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const { login } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message);
        return;
      }

      login(data.user, data.token);

      alert("Login successful!");

      setEmail("");
      setPassword("");

      const redirect = searchParams.get("redirect");

      if (redirect && redirect.startsWith("/") && !redirect.startsWith("//")) {
        router.replace(redirect);
      } else {
        router.replace("/");
      }
    } catch (error) {
      console.error("Login Error:", error);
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

        <div className="absolute inset-0 bg-[#14263D]/45" />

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
              STYLE • QUALITY • ELEGANCE
            </span>

            <h2 className="font-serif text-5xl leading-tight xl:text-7xl">
              Fashion is
              <br />
              more than
              <br />
              <span className="italic text-[#DCE6F2]">
                appearance.
              </span>
            </h2>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/80">
              Discover your style with premium collections
              designed for confidence and everyday elegance.
            </p>
          </div>

          <p className="text-[10px] tracking-[3px] text-white/70">
            JAMAL FASHION HOUSE — 2026
          </p>
        </div>
      </section>

      {/* RIGHT LOGIN SECTION */}
      <section className="flex min-h-screen items-center justify-center bg-white px-6 py-12 sm:px-12">

        <div className="w-full max-w-[420px]">

          {/* Mobile Logo */}
          <Link href="/" className="mb-12 block text-center lg:hidden">
            <h1 className="font-serif text-3xl font-bold tracking-[6px] text-[#243E63]">
              JAMAL
            </h1>
            <p className="mt-1 text-[8px] tracking-[4px] text-[#718096]">
              FASHION HOUSE
            </p>
          </Link>

          <div className="mb-10">
            <p className="mb-3 text-[10px] font-bold uppercase tracking-[4px] text-[#718096]">
              Welcome to Jamal Store
            </p>

            <h2 className="font-serif text-4xl text-[#17263A] sm:text-5xl">
              Sign In<span className="text-[#7894B5]">.</span>
            </h2>

            <p className="mt-4 text-sm leading-6 text-[#718096]">
              Welcome back! Please enter your details
              to access your account.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">

            {/* Email */}
            <div>
              <label className="mb-2 block text-xs font-bold tracking-wide text-[#243E63]">
                EMAIL ADDRESS
              </label>

              <div className="flex items-center border-b-2 border-[#DCE6F2] transition focus-within:border-[#243E63]">
                <Mail size={18} className="text-[#718096]" />

                <input
                  type="email"
                  placeholder="yourname@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full bg-transparent px-3 py-4 text-sm text-[#17263A] outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="mb-2 block text-xs font-bold tracking-wide text-[#243E63]">
                PASSWORD
              </label>

              <div className="flex items-center border-b-2 border-[#DCE6F2] transition focus-within:border-[#243E63]">
                <Lock size={18} className="text-[#718096]" />

                <input
                  type="password"
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full bg-transparent px-3 py-4 text-sm text-[#17263A] outline-none placeholder:text-gray-400"
                />
              </div>
            </div>

            {/* Forgot Password */}
            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-xs font-semibold text-[#49698F] hover:text-[#17263A] hover:underline"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="flex w-full items-center justify-center gap-3 bg-[#243E63] py-4 text-xs font-bold tracking-[3px] text-white transition hover:bg-[#17263A]"
            >
              SIGN IN
              <ArrowRight size={16} />
            </button>

          </form>

          {/* Register */}
          <div className="mt-9 border-t border-[#EDF1F6] pt-7 text-center">
            <p className="text-sm text-[#718096]">
              Don't have an account?{" "}
              <Link
                href="/register"
                className="font-bold text-[#243E63] hover:underline"
              >
                Create Account
              </Link>
            </p>
          </div>

          {/* Security Note */}
          <div className="mt-12 flex items-center justify-center gap-2 text-[10px] tracking-wide text-[#8A99AA]">
            <ShieldCheck size={15} />
            YOUR ACCOUNT IS SECURE WITH US
          </div>

        </div>
      </section>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <LoginForm />
    </Suspense>
  );
}
