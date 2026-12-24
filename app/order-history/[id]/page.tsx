
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  CheckCircle,
  Truck,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { API_BASE_URL } from "../../../Src/lib/api";

interface Order {
  id: string;
  date: string;
  customer?: {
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

export default function OrderDetails() {
  const params = useParams();
  const router = useRouter();

  const { user, token, isLoaded } = useAuth();

  const orderId = params.id as string;

  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoaded) return;

    if (!user || !token) {
      router.push(`/login?redirect=/order-history/${orderId}`);
      return;
    }

    const fetchOrder = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/api/orders/${orderId}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error(
            response.status === 404
              ? "Order not found"
              : "Failed to fetch order details"
          );
        }

        const data = await response.json();

        const formattedOrder: Order = {
          id: data._id,
          date: data.createdAt,
          customer: data.customer,
          items: data.items.map((item: any) => ({
            ...item,
            id: item.productId,
          })),
          total: data.total,
          status: data.status,
        };

        setOrder(formattedOrder);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, [orderId, token, user, isLoaded, router]);

  // Loading
  if (!isLoaded || loading) {
    return (
      <section className="min-h-screen bg-[#f8f6f1] flex items-center justify-center">
        <p className="text-lg font-semibold text-[#17212f]">
          Loading order details...
        </p>
      </section>
    );
  }

  // Order Not Found
  if (error || !order) {
    return (
      <section className="min-h-screen bg-[#f8f6f1] flex items-center justify-center px-4">
        <div className="text-center">
          <Package size={55} className="mx-auto text-[#b18a45] mb-4" />

          <h2 className="text-2xl font-bold text-[#17212f]">
            {error || "Order Not Found"}
          </h2>

          <Link
            href="/order-history"
            className="text-[#b18a45] underline mt-4 inline-block"
          >
            Back to Order History
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#f8f6f1] px-4 py-14">
      <div className="max-w-4xl mx-auto">

        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-[#17212f] mb-8 hover:text-[#b18a45]"
        >
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="bg-white rounded-3xl shadow-sm p-6 md:p-10">

          {/* Order Header */}
          <div className="flex flex-wrap justify-between gap-4 border-b pb-6">
            <div>
              <p className="text-sm text-gray-400">Order ID</p>

              <h1 className="text-2xl font-bold text-[#17212f]">
                #{order.id}
              </h1>

              <p className="text-sm text-gray-500 mt-2">
                {new Date(order.date).toLocaleString()}
              </p>
            </div>

            <span className="h-fit bg-green-50 text-green-700 px-5 py-2 rounded-full font-semibold text-sm">
              {order.status}
            </span>
          </div>

          {/* Order Items */}
          <div className="py-8 border-b">
            <h2 className="text-xl font-bold text-[#17212f] mb-6">
              Order Items
            </h2>

            <div className="space-y-6">
              {order.items.map((item, index) => (
                <div
                  key={`${item.id}-${item.size}-${index}`}
                  className="flex items-center gap-4"
                >
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-20 h-20 rounded-xl object-cover"
                  />

                  <div className="flex-1">
                    <h3 className="font-semibold text-[#17212f]">
                      {item.name}
                    </h3>

                    <p className="text-sm text-gray-500 mt-1">
                      Size: {item.size}
                    </p>

                    <p className="text-sm text-gray-500">
                      Quantity: {item.quantity}
                    </p>
                  </div>

                  <p className="font-semibold text-[#17212f]">
                    Rs. {(item.price * item.quantity).toLocaleString()}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Details */}
          <div className="py-8 border-b">
            <h2 className="text-xl font-bold text-[#17212f] mb-5">
              Customer Details
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 bg-[#f8f6f1] p-6 rounded-2xl">

              <div>
                <p className="text-sm text-gray-500">Full Name</p>
                <p className="font-semibold text-[#17212f]">
                  {order.customer?.name || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-semibold text-[#17212f]">
                  {order.customer?.email || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">Phone</p>
                <p className="font-semibold text-[#17212f]">
                  {order.customer?.phone || "N/A"}
                </p>
              </div>

              <div>
                <p className="text-sm text-gray-500">City</p>
                <p className="font-semibold text-[#17212f]">
                  {order.customer?.city || "N/A"}
                </p>
              </div>

              <div className="md:col-span-2">
                <p className="text-sm text-gray-500">
                  Delivery Address
                </p>

                <p className="font-semibold text-[#17212f]">
                  {order.customer?.address || "N/A"}
                </p>
              </div>

            </div>
          </div>

          {/* Order Summary */}
          <div className="py-8 border-b">
            <h2 className="text-xl font-bold text-[#17212f] mb-5">
              Order Summary
            </h2>

            <div className="flex justify-between text-gray-600 mb-3">
              <span>Subtotal</span>
              <span>Rs. {order.total.toLocaleString()}</span>
            </div>

            <div className="flex justify-between text-gray-600 mb-4">
              <span>Shipping</span>
              <span className="text-green-600">Free</span>
            </div>

            <div className="flex justify-between border-t pt-4">
              <span className="font-bold text-[#17212f]">
                Total
              </span>

              <span className="text-2xl font-bold text-[#b18a45]">
                Rs. {order.total.toLocaleString()}
              </span>
            </div>
          </div>

          {/* Order Status */}
          <div className="pt-8">
            <h2 className="text-xl font-bold text-[#17212f] mb-5">
              Order Status
            </h2>

            <div className="flex items-center gap-3 bg-green-50 p-5 rounded-2xl">
              <CheckCircle className="text-green-600" size={28} />

              <div>
                <p className="font-semibold text-green-800">
                  {order.status}
                </p>

                <p className="text-sm text-green-700">
                  Your order has been placed successfully.
                </p>
              </div>

              <Truck className="ml-auto text-green-700" size={30} />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
