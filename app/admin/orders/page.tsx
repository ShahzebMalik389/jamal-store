
"use client";

import { useEffect, useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useRouter } from "next/navigation";
import {
  Package,
  ShoppingBag,
  MapPin,
  Phone,
  CalendarDays,
  UserRound,
  Loader2,
  ClipboardList,
} from "lucide-react";
import { API_BASE_URL } from "../../../Src/lib/api";

interface Order {
  _id: string;
  total: number;
  status: string;
  createdAt: string;

  customer: {
    name: string;
    email: string;
    phone: string;
    city: string;
    address: string;
  };

  items: {
    name: string;
    quantity: number;
    price: number;
  }[];
}

export default function AdminOrdersPage() {
  const { user, token, isLoaded } = useAuth();
  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);

  // FETCH ALL ORDERS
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
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [user, token, isLoaded, router]);

  // UPDATE ORDER STATUS
  const updateStatus = async (
    orderId: string,
    status: string
  ) => {
    if (!token) return;

    setUpdatingId(orderId);

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/orders/admin/update-status/${orderId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      if (!response.ok) {
        throw new Error("Status update failed");
      }

      const data = await response.json();

      setOrders((previous) =>
        previous.map((order) =>
          order._id === orderId
            ? { ...order, status: data.order.status }
            : order
        )
      );
    } catch (error) {
      console.error(error);
      alert("Unable to update status");
    } finally {
      setUpdatingId(null);
    }
  };

  const getStatusStyle = (status: string) => {
    switch (status) {
      case "Delivered":
        return "bg-emerald-500/10 text-emerald-400 border-emerald-500/20";
      case "Shipped":
        return "bg-blue-500/10 text-blue-400 border-blue-500/20";
      case "Cancelled":
        return "bg-red-500/10 text-red-400 border-red-500/20";
      default:
        return "bg-amber-500/10 text-[#D6B36A] border-amber-500/20";
    }
  };

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-3 text-[#D6B36A]">
        <Loader2 className="animate-spin" size={22} />
        <span className="text-sm tracking-wider">Loading Orders...</span>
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
            All Orders
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage and track your customer orders.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start rounded-lg border border-[#B18A45]/20 bg-[#B18A45]/10 px-4 py-3">
          <ClipboardList size={17} className="text-[#D6B36A]" />
          <span className="text-xs font-medium tracking-wide text-[#D6B36A]">
            Order Management
          </span>
        </div>
      </div>

      {/* SUMMARY CARD */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <div className="relative overflow-hidden rounded-xl border border-[#B18A45]/20 bg-[#151515] p-5">
          <div className="absolute -right-5 -top-5 h-28 w-28 rounded-full bg-[#B18A45]/5 blur-2xl" />

          <div className="relative flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Total Orders
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#D6B36A]">
                {orders.length}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                All customer orders
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B18A45]/20 bg-[#B18A45]/10">
              <ShoppingBag size={23} className="text-[#D6B36A]" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#151515] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Processing
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-white">
                {orders.filter((o) => o.status === "Processing").length}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Orders awaiting processing
              </p>
            </div>

            <Package size={24} className="text-[#D6B36A]" />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#151515] p-5 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Delivered
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-emerald-400">
                {orders.filter((o) => o.status === "Delivered").length}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Successfully delivered orders
              </p>
            </div>

            <ShoppingBag size={24} className="text-emerald-400" />
          </div>
        </div>

      </div>

      {/* ORDERS TABLE */}
      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#151515]">

        <div className="flex flex-col justify-between gap-3 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-serif text-xl font-semibold text-white">
              Recent Orders
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              Complete customer order information
            </p>
          </div>

          <div className="flex items-center gap-2 self-start rounded-lg border border-white/10 bg-[#0D0D0D] px-3 py-2">
            <Package size={15} className="text-[#D6B36A]" />
            <span className="text-xs text-gray-400">
              {orders.length} Orders
            </span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[1050px] text-left">

            <thead className="bg-[#0D0D0D]">
              <tr className="text-[10px] uppercase tracking-[1.5px] text-[#B18A45]">
                <th className="px-5 py-4 font-semibold">Customer</th>
                <th className="px-5 py-4 font-semibold">Delivery Details</th>
                <th className="px-5 py-4 font-semibold">Products</th>
                <th className="px-5 py-4 font-semibold">Amount</th>
                <th className="px-5 py-4 font-semibold">Date</th>
                <th className="px-5 py-4 font-semibold">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-white/[0.06]">

              {orders.map((order) => (
                <tr
                  key={order._id}
                  className="align-top transition hover:bg-white/[0.025]"
                >

                  {/* CUSTOMER */}
                  <td className="px-5 py-5">
                    <div className="flex items-start gap-3">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#B18A45]/20 bg-[#B18A45]/10 text-[#D6B36A]">
                        <UserRound size={16} />
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-white">
                          {order.customer?.name || "N/A"}
                        </p>

                        <p className="mt-1 text-xs text-gray-500">
                          {order.customer?.email || "N/A"}
                        </p>
                      </div>
                    </div>
                  </td>

                  {/* DELIVERY */}
                  <td className="max-w-[230px] px-5 py-5">
                    <div className="space-y-2">
                      <p className="flex items-center gap-2 text-xs font-medium text-gray-300">
                        <MapPin size={13} className="shrink-0 text-[#B18A45]" />
                        {order.customer?.city || "City not provided"}
                      </p>

                      <p className="pl-5 text-xs leading-5 text-gray-500">
                        {order.customer?.address || "Address not provided"}
                      </p>

                      <p className="flex items-center gap-2 text-xs text-gray-500">
                        <Phone size={12} className="text-[#B18A45]" />
                        {order.customer?.phone || "N/A"}
                      </p>
                    </div>
                  </td>

                  {/* PRODUCTS */}
                  <td className="px-5 py-5">
                    <div className="space-y-2">
                      {order.items?.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-2"
                        >
                          <span className="flex h-6 min-w-6 items-center justify-center rounded-md bg-[#B18A45]/10 px-1 text-[10px] font-semibold text-[#D6B36A]">
                            {item.quantity}x
                          </span>

                          <span className="max-w-[170px] text-xs text-gray-400">
                            {item.name}
                          </span>
                        </div>
                      ))}
                    </div>
                  </td>

                  {/* AMOUNT */}
                  <td className="px-5 py-5">
                    <p className="whitespace-nowrap font-serif text-base font-semibold text-[#D6B36A]">
                      Rs. {order.total.toLocaleString()}
                    </p>
                  </td>

                  {/* DATE */}
                  <td className="px-5 py-5">
                    <div className="flex items-center gap-2 whitespace-nowrap text-xs text-gray-400">
                      <CalendarDays size={14} className="text-[#B18A45]" />
                      {new Date(order.createdAt).toLocaleDateString()}
                    </div>
                  </td>

                  {/* STATUS */}
                  <td className="px-5 py-5">
                    <div className="space-y-2">
                      <span className={`inline-flex rounded-md border px-2.5 py-1 text-[10px] font-semibold ${getStatusStyle(order.status)}`}>
                        {order.status}
                      </span>

                      <select
                        value={order.status}
                        disabled={updatingId === order._id}
                        onChange={(e) =>
                          updateStatus(order._id, e.target.value)
                        }
                        className="block w-[130px] rounded-lg border border-white/10 bg-[#0D0D0D] px-2 py-2 text-xs text-gray-300 outline-none transition focus:border-[#B18A45] disabled:opacity-50"
                      >
                        <option value="Processing">Processing</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>

                      {updatingId === order._id && (
                        <p className="text-[10px] text-[#D6B36A]">
                          Updating...
                        </p>
                      )}
                    </div>
                  </td>

                </tr>
              ))}

              {orders.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-16 text-center">
                    <Package
                      size={35}
                      className="mx-auto mb-3 text-[#B18A45]/50"
                    />

                    <p className="font-serif text-lg text-white">
                      No Orders Found
                    </p>

                    <p className="mt-1 text-xs text-gray-500">
                      Customer orders will appear here.
                    </p>
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </section>

    </main>
  );
}
