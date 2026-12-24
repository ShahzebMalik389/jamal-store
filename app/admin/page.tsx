
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ShoppingBag,
  DollarSign,
  Users,
  Package,
  ArrowUpRight,
  ArrowRight,
  TrendingUp,
  Clock,
  LayoutDashboard,
} from "lucide-react";
import { useAuth } from "../../app/context/AuthContext";
import { API_BASE_URL } from "../../Src/lib/api";

interface Order {
  _id: string;
  customer: {
    name: string;
    email: string;
  };
  items: {
    name: string;
    quantity: number;
  }[];
  total: number;
  status: string;
  createdAt: string;
}

export default function AdminDashboard() {
  const { user, token, isLoaded } = useAuth();
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoaded) return;

    if (!user || !token) {
      router.push("/login");
      return;
    }

    const fetchOrders = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/orders/admin/all-orders`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch orders");
        }

        const data = await response.json();
        setOrders(data);
      } catch (err) {
        console.error("Dashboard Error:", err);
        setError("Orders load nahi ho sake.");
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, token, isLoaded, router]);

  const totalOrders = orders.length;

  const totalSales = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const totalCustomers = new Set(
    orders.map((order) => order.customer?.email).filter(Boolean)
  ).size;

  const totalProducts = orders.reduce(
    (sum, order) =>
      sum +
      (order.items?.reduce(
        (itemSum, item) => itemSum + Number(item.quantity || 0),
        0
      ) || 0),
    0
  );

  const stats = [
    {
      title: "Total Orders",
      value: totalOrders.toLocaleString(),
      icon: ShoppingBag,
      link: "/admin/orders",
      linkLabel: "View All Orders",
      description: "All customer orders",
    },
    {
      title: "Total Sales",
      value: `Rs. ${totalSales.toLocaleString()}`,
      icon: DollarSign,
      link: "/admin/totalSales",
      linkLabel: "View Sales Overview",
      description: "Total order value",
    },
    {
      title: "Total Customers",
      value: totalCustomers.toLocaleString(),
      icon: Users,
      link: "/admin/customers",
      linkLabel: "View Customers",
      description: "Unique customers in orders",
    },
    {
      title: "Products Sold",
      value: totalProducts.toLocaleString(),
      icon: Package,
      link: "/admin/sold-products",
      linkLabel: "View Sold Products",
      description: "Total units ordered",
    },
  ];

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-[#181512] flex items-center justify-center">
        <div className="text-center">
          <div className="w-10 h-10 border-4 border-[#D6A76C] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#F5E9D8] font-medium">
            Loading Dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#181512] text-[#F5E9D8] p-5 md:p-8 xl:p-10 font-sans">

      {/* HEADER */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-10">

        <div>
          <div className="flex items-center gap-2 text-[#D6A76C] mb-3">
            <LayoutDashboard size={17} />
            <span className="text-xs font-bold tracking-[3px] uppercase">
              Jamal Store / Admin
            </span>
          </div>

          <h1 className="text-3xl md:text-4xl font-serif font-bold text-[#F5E9D8]">
            Dashboard Overview
          </h1>

          <p className="text-[#A99D90] mt-2 text-sm">
            Welcome back, {user?.name || "Admin"}. Here is what is happening in your store.
          </p>
        </div>

        <div className="bg-[#24201C] border border-[#493B2D] rounded-xl px-5 py-4 flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-[#D6A76C] text-[#181512] flex items-center justify-center font-bold">
            {user?.name?.charAt(0)?.toUpperCase() || "A"}
          </div>

          <div>
            <p className="text-sm font-semibold text-[#F5E9D8]">
              {user?.name || "Administrator"}
            </p>
            <p className="text-xs text-[#A99D90]">
              Store Administrator
            </p>
          </div>
        </div>

      </div>

      {/* ERROR */}
      {error && (
        <div className="bg-red-950/40 border border-red-800 text-red-300 p-4 rounded-xl mb-6">
          {error}
        </div>
      )}

      {/* PERFORMANCE */}
      <div className="flex items-center justify-between mb-5">
        <div>
          <h2 className="text-xl font-bold text-[#F5E9D8]">
            Store Performance
          </h2>
          <p className="text-sm text-[#A99D90] mt-1">
            Overview of your store statistics
          </p>
        </div>

        <span className="text-xs font-semibold bg-[#24201C] border border-[#493B2D] px-4 py-2 rounded-full text-[#D6A76C]">
          All Time
        </span>
      </div>

      {/* STATISTICS CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <Link
              href={stat.link}
              key={stat.title}
              className="group bg-[#24201C] rounded-2xl border border-[#493B2D] p-6 hover:border-[#D6A76C] hover:shadow-[0_12px_35px_rgba(214,167,108,0.08)] hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex justify-between items-start">

                <div className="w-12 h-12 rounded-xl bg-[#34291F] flex items-center justify-center group-hover:bg-[#D6A76C] transition-colors">
                  <Icon
                    size={23}
                    className="text-[#D6A76C] group-hover:text-[#181512] transition-colors"
                  />
                </div>

                <ArrowUpRight
                  size={20}
                  className="text-[#746658] group-hover:text-[#D6A76C] transition"
                />

              </div>

              <p className="text-sm text-[#A99D90] mt-6">
                {stat.title}
              </p>

              <h3 className="text-2xl font-bold text-[#F5E9D8] mt-2 break-words">
                {stat.value}
              </h3>

              <p className="text-xs text-[#897D70] mt-2">
                {stat.description}
              </p>

              <div className="border-t border-[#40352B] mt-5 pt-4 flex items-center justify-between">
                <span className="text-xs font-semibold text-[#D6A76C]">
                  {stat.linkLabel}
                </span>

                <ArrowRight
                  size={15}
                  className="text-[#D6A76C] group-hover:translate-x-1 transition"
                />
              </div>
            </Link>
          );
        })}

      </div>

      {/* RECENT ORDERS */}
      <div className="mt-10 bg-[#24201C] rounded-2xl border border-[#493B2D] overflow-hidden">

        <div className="p-6 md:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#40352B]">

          <div>
            <div className="flex items-center gap-2">
              <Clock size={18} className="text-[#D6A76C]" />

              <h2 className="text-xl font-bold text-[#F5E9D8]">
                Recent Orders
              </h2>
            </div>

            <p className="text-sm text-[#A99D90] mt-2">
              Latest orders received by your store
            </p>
          </div>

          <Link
            href="/admin/orders"
            className="inline-flex items-center justify-center gap-2 bg-[#D6A76C] text-[#181512] px-5 py-3 rounded-lg text-sm font-bold hover:bg-[#E8C18F] transition"
          >
            View All Orders
            <ArrowRight size={16} />
          </Link>

        </div>

        {orders.length === 0 ? (
          <div className="py-16 text-center">
            <ShoppingBag
              size={35}
              className="text-[#746658] mx-auto mb-3"
            />
            <p className="text-[#A99D90]">
              No orders found.
            </p>
          </div>
        ) : (

          <div className="overflow-x-auto">

            <table className="w-full text-left min-w-[650px]">

              <thead className="bg-[#30271F] text-[#C5B6A5] text-xs uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">Customer</th>
                  <th className="px-6 py-4">Order Value</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Order Date</th>
                </tr>
              </thead>

              <tbody>

                {orders.slice(0, 5).map((order) => (

                  <tr
                    key={order._id}
                    className="border-t border-[#40352B] hover:bg-[#30271F] transition"
                  >

                    <td className="px-6 py-5">
                      <div className="flex items-center gap-3">

                        <div className="w-10 h-10 rounded-full bg-[#34291F] text-[#D6A76C] flex items-center justify-center font-bold">
                          {order.customer?.name?.charAt(0)?.toUpperCase() || "C"}
                        </div>

                        <div>
                          <p className="font-semibold text-sm text-[#F5E9D8]">
                            {order.customer?.name || "Customer"}
                          </p>

                          <p className="text-xs text-[#A99D90] mt-1">
                            {order.customer?.email || ""}
                          </p>
                        </div>

                      </div>
                    </td>

                    <td className="px-6 py-5">
                      <span className="font-bold text-sm text-[#F5E9D8]">
                        Rs. {Number(order.total || 0).toLocaleString()}
                      </span>
                    </td>

                    <td className="px-6 py-5">
                      <span
                        className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-semibold ${
                          order.status === "Delivered"
                            ? "bg-green-950 text-green-300"
                            : order.status === "Cancelled"
                            ? "bg-red-950 text-red-300"
                            : order.status === "Shipped"
                            ? "bg-blue-950 text-blue-300"
                            : "bg-amber-950 text-amber-300"
                        }`}
                      >
                        {order.status}
                      </span>
                    </td>

                    <td className="px-6 py-5 text-sm text-[#A99D90]">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        )}

      </div>

      {/* BOTTOM BANNER */}
      <div className="mt-8 bg-[#30271F] border border-[#493B2D] rounded-2xl p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between gap-5">

        <div>
          <div className="flex items-center gap-2 text-[#D6A76C] mb-2">
            <TrendingUp size={18} />
            <span className="text-xs font-bold tracking-widest uppercase">
              Store Management
            </span>
          </div>

          <h3 className="text-xl font-serif font-bold text-[#F5E9D8]">
            Manage your store with confidence.
          </h3>

          <p className="text-[#A99D90] text-sm mt-2">
            Keep track of your orders, customers and products.
          </p>
        </div>

        <Link
          href="/admin/orders"
          className="bg-[#D6A76C] text-[#181512] px-6 py-3 rounded-lg text-sm font-bold hover:bg-[#E8C18F] transition text-center"
        >
          Manage Orders
        </Link>

      </div>

    </main>
  );
}
