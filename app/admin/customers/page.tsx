
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users,
  Mail,
  Phone,
  MapPin,
  CalendarDays,
  UserRound,
  Loader2,
  Search,
  AlertCircle,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { API_BASE_URL } from "../../../Src/lib/api";

interface Customer {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  city?: string;
  createdAt: string;
}

export default function CustomersPage() {
  const { user, token, isLoaded } = useAuth();
  const router = useRouter();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");

  // FETCH CUSTOMERS
  useEffect(() => {
    if (!isLoaded) return;

    if (!user || !token) {
      router.push("/login");
      return;
    }

    const fetchCustomers = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/admin/customers`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch customers");
        }

        const data = await response.json();
        setCustomers(data.customers || []);
      } catch (error) {
        console.error("Customers Error:", error);
        setError("Customers load nahi ho sake.");
      } finally {
        setLoading(false);
      }
    };

    fetchCustomers();
  }, [user, token, isLoaded, router]);

  // SEARCH CUSTOMERS
  const filteredCustomers = customers.filter((customer) => {
    const query = search.toLowerCase();

    return (
      customer.name.toLowerCase().includes(query) ||
      customer.email.toLowerCase().includes(query) ||
      (customer.phone || "").toLowerCase().includes(query) ||
      (customer.city || "").toLowerCase().includes(query)
    );
  });

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-3 text-[#D6B36A]">
        <Loader2 size={22} className="animate-spin" />
        <span className="text-sm tracking-wider">
          Loading Customers...
        </span>
      </div>
    );
  }

  return (
    <main className="min-h-screen space-y-7 bg-[#090909] p-3 text-white sm:p-5 lg:p-7">

      {/* HEADER */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-6 sm:flex-row sm:items-center">

        <div>
          <div className="mb-2 flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[3px] text-[#B18A45]">
            <span className="h-px w-6 bg-[#B18A45]" />
            Store Management
          </div>

          <h1 className="font-serif text-3xl font-semibold tracking-wide text-white sm:text-4xl">
            All Customers
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage and view your registered customers.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg border border-[#B18A45]/20 bg-[#B18A45]/10 px-4 py-3">
          <Users size={17} className="text-[#D6B36A]" />
          <span className="text-xs font-medium tracking-wide text-[#D6B36A]">
            Customer Management
          </span>
        </div>

      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        {/* TOTAL CUSTOMERS */}
        <div className="rounded-xl border border-[#B18A45]/20 bg-[#151515] p-5">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Total Customers
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#D6B36A]">
                {customers.length}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Registered customers
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B18A45]/20 bg-[#B18A45]/10">
              <Users size={23} className="text-[#D6B36A]" />
            </div>

          </div>
        </div>

        {/* CUSTOMER CITIES */}
        <div className="rounded-xl border border-white/10 bg-[#151515] p-5">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Cities Covered
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-white">
                {new Set(
                  customers
                    .map((customer) => customer.city?.trim().toLowerCase())
                    .filter(Boolean)
                ).size}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Different customer cities
              </p>
            </div>

            <MapPin size={24} className="text-[#D6B36A]" />

          </div>
        </div>

        {/* CUSTOMER RECORDS */}
        <div className="rounded-xl border border-white/10 bg-[#151515] p-5 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">

            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Customer Records
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-white">
                {filteredCustomers.length}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Currently displayed customers
              </p>
            </div>

            <UserRound size={24} className="text-[#D6B36A]" />

          </div>
        </div>

      </div>

      {/* ERROR MESSAGE */}
      {error && (
        <div className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {/* CUSTOMER TABLE */}
      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#151515]">

        {/* TABLE HEADER */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="font-serif text-xl font-semibold text-white">
              Customer Directory
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Complete registered customer information.
            </p>
          </div>

          {/* SEARCH */}
          <div className="relative w-full sm:max-w-[280px]">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B18A45]"
            />

            <input
              type="text"
              placeholder="Search customers..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#0D0D0D] py-2.5 pl-10 pr-4 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-[#B18A45]"
            />
          </div>

        </div>

        {/* TABLE */}
        {filteredCustomers.length === 0 ? (
          <div className="py-16 text-center">

            <Users
              size={35}
              className="mx-auto mb-3 text-[#B18A45]/50"
            />

            <p className="font-serif text-lg text-white">
              No Customers Found
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Try another search or check registered customers.
            </p>

          </div>
        ) : (
          <div className="overflow-x-auto">

            <table className="w-full min-w-[850px] text-left">

              <thead className="bg-[#0D0D0D]">
                <tr className="text-[10px] uppercase tracking-[1.5px] text-[#B18A45]">
                  <th className="px-5 py-4 font-semibold">Customer</th>
                  <th className="px-5 py-4 font-semibold">Email</th>
                  <th className="px-5 py-4 font-semibold">Phone</th>
                  <th className="px-5 py-4 font-semibold">City</th>
                  <th className="px-5 py-4 font-semibold">Joined Date</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.06]">

                {filteredCustomers.map((customer) => (
                  <tr
                    key={customer._id}
                    className="transition hover:bg-white/[0.025]"
                  >

                    {/* CUSTOMER */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-3">

                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#B18A45]/20 bg-[#B18A45]/10 text-[#D6B36A]">
                          <UserRound size={17} />
                        </div>

                        <div>
                          <p className="text-sm font-semibold text-white">
                            {customer.name}
                          </p>

                          <p className="mt-1 text-[10px] text-gray-500">
                            Registered Customer
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* EMAIL */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Mail size={14} className="shrink-0 text-[#B18A45]" />

                        <span>{customer.email}</span>
                      </div>
                    </td>

                    {/* PHONE */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <Phone size={14} className="shrink-0 text-[#B18A45]" />

                        <span>
                          {customer.phone || "Not provided"}
                        </span>
                      </div>
                    </td>

                    {/* CITY */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 text-xs text-gray-400">
                        <MapPin size={14} className="shrink-0 text-[#B18A45]" />

                        <span>
                          {customer.city || "Not provided"}
                        </span>
                      </div>
                    </td>

                    {/* JOINED */}
                    <td className="px-5 py-5">
                      <div className="flex items-center gap-2 whitespace-nowrap text-xs text-gray-400">
                        <CalendarDays
                          size={14}
                          className="text-[#B18A45]"
                        />

                        {new Date(customer.createdAt).toLocaleDateString()}
                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

        {/* FOOTER */}
        <div className="border-t border-white/10 px-5 py-4">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-semibold text-[#D6B36A]">
              {filteredCustomers.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-white">
              {customers.length}
            </span>{" "}
            customers
          </p>
        </div>

      </section>

    </main>
  );
}
