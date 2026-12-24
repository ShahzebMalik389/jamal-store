
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  DollarSign,
  ShoppingBag,
  TrendingUp,
  CalendarDays,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { API_BASE_URL } from "../../../Src/lib/api";

interface Order {
  _id: string;
  customer: {
    name: string;
    email: string;
  };
  total: number;
  status: string;
  createdAt: string;
}

export default function SalesPage() {
  const { user, token, isLoaded } = useAuth();
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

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
          throw new Error("Failed to fetch sales");
        }

        const data = await response.json();
        setOrders(Array.isArray(data) ? data : data.orders || []);
      } catch (error) {
        console.error("Sales Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, token, isLoaded, router]);

  const totalSales = orders.reduce(
    (sum, order) => sum + Number(order.total || 0),
    0
  );

  const deliveredOrders = orders.filter(
    (order) => order.status?.toLowerCase() === "delivered"
  ).length;

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center text-[#D6B36A]">
        Loading Sales...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] p-5 md:p-10">

      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-[#B18A45] hover:text-[#D6B36A] mb-8 transition"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">Back to Dashboard</span>
      </Link>

      {/* Header */}
      <div className="mb-9">
        <p className="text-[#B18A45] text-xs tracking-[4px] uppercase mb-3">
          Jamal Store / Analytics
        </p>

        <h1 className="text-3xl md:text-4xl font-serif text-white">
          Sales <span className="text-[#D6B36A]">Overview</span>
        </h1>

        <p className="text-gray-500 text-sm mt-3">
          Complete sales performance and transaction details.
        </p>
      </div>

      {/* Statistics */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">

        <div className="bg-[#151515] border border-[#292929] rounded-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm">Total Revenue</p>
              <h2 className="text-2xl md:text-3xl font-serif text-[#D6B36A] mt-4">
                Rs. {totalSales.toLocaleString()}
              </h2>
            </div>

            <div className="bg-[#B18A45]/10 p-3 rounded-lg">
              <DollarSign className="text-[#D6B36A]" size={25} />
            </div>
          </div>
        </div>

        <div className="bg-[#151515] border border-[#292929] rounded-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm">Total Orders</p>
              <h2 className="text-3xl font-serif text-white mt-4">
                {orders.length}
              </h2>
            </div>

            <div className="bg-[#B18A45]/10 p-3 rounded-lg">
              <ShoppingBag className="text-[#D6B36A]" size={25} />
            </div>
          </div>
        </div>

        <div className="bg-[#151515] border border-[#292929] rounded-xl p-6 sm:col-span-2 lg:col-span-1">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm">Delivered Orders</p>
              <h2 className="text-3xl font-serif text-white mt-4">
                {deliveredOrders}
              </h2>
            </div>

            <div className="bg-[#B18A45]/10 p-3 rounded-lg">
              <TrendingUp className="text-[#D6B36A]" size={25} />
            </div>
          </div>
        </div>

      </div>

      {/* Transactions */}
      <div className="bg-[#151515] border border-[#292929] rounded-xl mt-9 overflow-hidden">

        <div className="p-5 md:p-6 border-b border-[#292929]">
          <div className="flex items-center gap-3">
            <CalendarDays className="text-[#D6B36A]" size={21} />

            <div>
              <h2 className="text-lg font-serif text-white">
                Sales Transactions
              </h2>
              <p className="text-gray-500 text-xs mt-1">
                All customer orders and payment amounts
              </p>
            </div>
          </div>
        </div>

        {orders.length === 0 ? (
          <div className="text-center py-14">
            <ShoppingBag
              size={35}
              className="text-gray-600 mx-auto mb-3"
            />
            <p className="text-gray-400">No sales found.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-[#0D0D0D] text-[#D6B36A]">
                <tr className="text-xs uppercase tracking-wider">
                  <th className="p-5 font-medium">Customer</th>
                  <th className="p-5 font-medium">Amount</th>
                  <th className="p-5 font-medium">Status</th>
                  <th className="p-5 font-medium">Date</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order._id}
                    className="border-t border-[#292929] hover:bg-[#1c1c1c] transition"
                  >
                    <td className="p-5">
                      <p className="font-medium text-white text-sm">
                        {order.customer?.name || "Customer"}
                      </p>
                      <p className="text-gray-500 text-xs mt-1">
                        {order.customer?.email || ""}
                      </p>
                    </td>

                    <td className="p-5">
                      <span className="text-[#D6B36A] font-semibold text-sm">
                        Rs. {Number(order.total || 0).toLocaleString()}
                      </span>
                    </td>

                    <td className="p-5">
                      <span className="inline-block bg-[#B18A45]/10 text-[#D6B36A] border border-[#B18A45]/20 px-3 py-1 rounded-full text-xs capitalize">
                        {order.status}
                      </span>
                    </td>

                    <td className="p-5 text-gray-400 text-sm whitespace-nowrap">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>

            </table>
          </div>
        )}
      </div>

    </div>
  );
}
