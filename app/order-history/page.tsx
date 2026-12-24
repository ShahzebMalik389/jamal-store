
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  Package,
  ShoppingBag,
  Clock,
  Truck,
  MapPin,
  Phone,
  Mail,
  User,
  ArrowRight,
  ShieldCheck,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../../Src/lib/api";

interface Order {
  id: string;
  date: string;
  customer: {
    name: string;
    email: string;
    phone: string;
    city: string;
    address: string;
  };
  items: {
    id: number;
    name: string;
    price: number;
    image: string;
    size: string;
    quantity: number;
  }[];
  total: number;
  status: string;
}

export default function OrderHistory() {
  const { token, user, isLoaded } = useAuth();

  const [loading, setLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    if (!isLoaded) return;

    if (!user || !token) {
      setOrders([]);
      setLoading(false);
      return;
    }

    const fetchOrders = async () => {
      try {
        setLoading(true);

        const response = await fetch(
          `${API_BASE_URL}/api/orders/my-orders`,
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

        const formattedOrders = data.map((order: any) => ({
          ...order,
          id: order._id,
          date: order.createdAt,
          items: order.items.map((item: any) => ({
            ...item,
            id: item.productId,
          })),
        }));

        setOrders(formattedOrders);
      } catch (error) {
        console.error("Order Fetch Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token, user, isLoaded]);

  return (
    <section className="min-h-screen bg-[#F3F6FA] px-4 py-10 md:py-12">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="mb-7">
          <p className="text-xs tracking-[3px] uppercase text-[#243E63] font-bold">
            My Account
          </p>

          <h1 className="text-3xl font-bold text-[#17263A] mt-2">
            Order History
          </h1>

          <p className="text-sm text-[#718096] mt-1">
            Track and manage your previous orders.
          </p>
        </div>

        {/* Loading */}
        {(!isLoaded || loading) && (
          <div className="bg-white rounded-xl border border-[#DCE6F2] p-9 text-center">
            <div className="w-9 h-9 border-4 border-[#DCE6F2] border-t-[#243E63] rounded-full animate-spin mx-auto mb-3" />
            <p className="text-sm text-[#243E63] font-semibold">
              Loading your orders...
            </p>
          </div>
        )}

        {/* Empty Orders */}
        {isLoaded && !loading && orders.length === 0 && (
          <div className="bg-white border border-[#DCE6F2] rounded-2xl p-9 text-center shadow-sm">

            <div className="w-16 h-16 bg-[#DCE6F2] rounded-xl flex items-center justify-center mx-auto mb-4">
              <Package size={30} className="text-[#243E63]" />
            </div>

            <h2 className="text-xl font-bold text-[#17263A]">
              No Orders Yet
            </h2>

            <p className="text-sm text-[#718096] mt-2 mb-6">
              You haven't placed any orders yet.
            </p>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#243E63] text-white px-6 py-3 rounded-lg hover:bg-[#17263A] transition text-sm font-semibold"
            >
              <ShoppingBag size={17} />
              Start Shopping
            </Link>
          </div>
        )}

        {/* Orders */}
        {!loading && orders.length > 0 && (
          <div className="space-y-5">

            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white border border-[#DCE6F2] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
              >

                {/* Order Header */}
                <div className="bg-[#F3F6FA] border-b border-[#DCE6F2] px-4 py-4 md:px-5">

                  <div className="flex flex-wrap items-center justify-between gap-3">

                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#718096] font-semibold">
                        Order ID
                      </p>

                      <h3 className="text-sm font-bold text-[#17263A] mt-1 break-all">
                        #{order.id}
                      </h3>

                      <p className="text-xs text-[#718096] mt-1">
                        {new Date(order.date).toLocaleString()}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">

                      <span className="inline-flex items-center gap-1.5 bg-[#DCE6F2] text-[#243E63] px-3 py-2 rounded-full text-xs font-bold">
                        <Clock size={14} />
                        {order.status}
                      </span>

                      <span className="hidden sm:inline-flex items-center gap-1.5 bg-white border border-[#DCE6F2] text-[#243E63] px-3 py-2 rounded-full text-xs font-semibold">
                        <Package size={14} />
                        {order.items.length} Items
                      </span>

                    </div>
                  </div>
                </div>

                <div className="p-4 md:p-5">

                  {/* Products */}
                  <div className="mb-5">

                    <h3 className="text-sm font-bold text-[#17263A] mb-3">
                      Ordered Products
                    </h3>

                    <div className="space-y-3">

                      {order.items.map((item, index) => (
                        <div
                          key={`${item.id}-${item.size}-${index}`}
                          className="flex items-center gap-3 border-b border-[#DCE6F2] pb-3 last:border-0 last:pb-0"
                        >

                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-14 h-14 rounded-lg object-cover bg-[#F3F6FA] border border-[#DCE6F2]"
                          />

                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-[#17263A]">
                              {item.name}
                            </h4>

                            <p className="text-xs text-[#718096] mt-1">
                              Size: {item.size} · Qty: {item.quantity}
                            </p>
                          </div>

                          <p className="text-sm font-bold text-[#243E63] whitespace-nowrap">
                            Rs. {(item.price * item.quantity).toLocaleString()}
                          </p>

                        </div>
                      ))}

                    </div>
                  </div>

                  {/* Delivery Information */}
                  <div className="bg-[#F3F6FA] border border-[#DCE6F2] rounded-xl p-4 mb-5">

                    <div className="flex items-center gap-2 mb-4">
                      <Truck size={17} className="text-[#243E63]" />

                      <h3 className="text-sm font-bold text-[#17263A]">
                        Delivery Information
                      </h3>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-3">

                      <div>
                        <p className="flex items-center gap-1.5 text-[11px] text-[#718096] mb-1">
                          <User size={13} />
                          Customer Name
                        </p>

                        <p className="text-xs font-semibold text-[#17263A]">
                          {order.customer?.name || "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="flex items-center gap-1.5 text-[11px] text-[#718096] mb-1">
                          <Mail size={13} />
                          Email
                        </p>

                        <p className="text-xs font-semibold text-[#17263A] break-all">
                          {order.customer?.email || "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="flex items-center gap-1.5 text-[11px] text-[#718096] mb-1">
                          <Phone size={13} />
                          Phone
                        </p>

                        <p className="text-xs font-semibold text-[#17263A]">
                          {order.customer?.phone || "N/A"}
                        </p>
                      </div>

                      <div>
                        <p className="flex items-center gap-1.5 text-[11px] text-[#718096] mb-1">
                          <MapPin size={13} />
                          City
                        </p>

                        <p className="text-xs font-semibold text-[#17263A]">
                          {order.customer?.city || "N/A"}
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <p className="flex items-center gap-1.5 text-[11px] text-[#718096] mb-1">
                          <MapPin size={13} />
                          Delivery Address
                        </p>

                        <p className="text-xs font-semibold text-[#17263A] leading-5">
                          {order.customer?.address || "N/A"}
                        </p>
                      </div>

                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#DCE6F2] pt-4">

                    <div>
                      <p className="text-xs text-[#718096]">
                        Total Order Amount
                      </p>

                      <h3 className="text-xl font-bold text-[#243E63] mt-1">
                        Rs. {order.total.toLocaleString()}
                      </h3>
                    </div>

                    <Link
                      href={`/order-history/${order.id}`}
                      className="inline-flex items-center gap-2 bg-[#243E63] text-white px-5 py-2.5 rounded-lg hover:bg-[#17263A] transition text-sm font-semibold"
                    >
                      View Details
                      <ArrowRight size={15} />
                    </Link>

                  </div>

                </div>
              </div>
            ))}

          </div>
        )}

        {/* Security */}
        {!loading && orders.length > 0 && (
          <div className="flex items-center justify-center gap-2 text-xs text-[#718096] mt-6">
            <ShieldCheck size={16} className="text-[#243E63]" />
            Your order information is securely managed.
          </div>
        )}

      </div>
    </section>
  );
}
