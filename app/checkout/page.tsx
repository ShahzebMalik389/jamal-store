
"use client";

import Link from "next/link";
import { useAppSelector, useAppDispatch } from "../../Src/ReduxStore/hooks";
import {
  ShieldCheck,
  Truck,
  CreditCard,
  MapPin,
  Phone,
  User,
  Mail,
  ShoppingBag,
  ArrowLeft,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { clearCart } from "../../Src/ReduxStore/cartSlice";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { API_BASE_URL } from "../../Src/lib/api";

export default function CheckoutPage() {
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("");
  const [address, setAddress] = useState("");

  const dispatch = useAppDispatch();
  const router = useRouter();
  const { user, token, isLoaded } = useAuth();

  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isLoaded && !user) {
      router.replace("/login?redirect=/checkout");
    }
  }, [isLoaded, user, router]);

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleSubmit = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!token || !user) {
      router.replace("/login?redirect=/checkout");
      return;
    }

    if (isSubmitting) return;

    setIsSubmitting(true);

    const customer = {
      name: user.name,
      email: user.email,
      phone,
      city,
      address,
    };

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/orders`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            customer,
            items: cartItems,
            total: subtotal,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Order could not be placed"
        );
      }

      const newOrder = {
        id: data.order._id,
        date: data.order.createdAt,
        customer,
        items: cartItems,
        total: data.order.total,
        status: data.order.status,
      };

      const existingOrders = JSON.parse(
        localStorage.getItem("orders") || "[]"
      );

      localStorage.setItem(
        "orders",
        JSON.stringify([newOrder, ...existingOrders])
      );

      dispatch(clearCart());

      router.push("/order-success");
    } catch (error) {
      console.error("Order Error:", error);

      alert(
        error instanceof Error
          ? error.message
          : "Something went wrong"
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isLoaded || !user) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center bg-[#F3F6FA]">
        <p className="text-[#243E63] font-semibold">
          Checking authentication...
        </p>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center bg-[#F3F6FA] px-5">
        <div className="w-20 h-20 rounded-full bg-[#DCE6F2] flex items-center justify-center mb-5">
          <ShoppingBag size={34} className="text-[#243E63]" />
        </div>

        <h1 className="text-3xl font-bold text-[#17263A] mb-3">
          Your Cart is Empty
        </h1>

        <p className="text-[#718096] mb-7 text-center">
          Add some products before proceeding to checkout.
        </p>

        <Link
          href="/products"
          className="bg-[#243E63] text-white px-8 py-3 rounded-xl font-semibold hover:bg-[#17263A] transition"
        >
          Shop Now
        </Link>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-[#F3F6FA] py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="mb-10">
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#718096] hover:text-[#243E63] transition mb-7"
          >
            <ArrowLeft size={17} />
            Back to Cart
          </Link>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-[#243E63] font-bold tracking-[4px] text-sm">
                JAMAL STORE
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-[#17263A] mt-3">
                Secure Checkout
              </h1>

              <p className="text-[#718096] mt-2">
                Complete your delivery details to place your order.
              </p>
            </div>

            <div className="flex items-center gap-2 text-sm text-[#243E63] font-semibold bg-white border border-[#DCE6F2] rounded-full px-5 py-3 w-fit">
              <ShieldCheck size={19} />
              Secure Ordering
            </div>
          </div>
        </div>

        {/* Checkout Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Delivery Form */}
          <div className="lg:col-span-2 bg-white border border-[#DCE6F2] rounded-2xl p-6 md:p-9 shadow-sm">

            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 rounded-xl bg-[#DCE6F2] flex items-center justify-center">
                <MapPin className="text-[#243E63]" size={23} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#17263A]">
                  Delivery Information
                </h2>
                <p className="text-sm text-[#718096] mt-1">
                  Where should we deliver your order?
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name and Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#243E63] mb-2">
                    <User size={16} />
                    Full Name
                  </label>

                  <input
                    type="text"
                    required
                    value={user?.name || ""}
                    readOnly
                    className="w-full bg-[#F3F6FA] text-[#718096] border border-[#DCE6F2] rounded-xl p-4 outline-none cursor-not-allowed"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#243E63] mb-2">
                    <Mail size={16} />
                    Email Address
                  </label>

                  <input
                    type="email"
                    required
                    value={user?.email || ""}
                    readOnly
                    className="w-full bg-[#F3F6FA] text-[#718096] border border-[#DCE6F2] rounded-xl p-4 outline-none cursor-not-allowed"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#243E63] mb-2">
                    <Phone size={16} />
                    Phone Number
                  </label>

                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XXXXXXXXX"
                    className="w-full bg-white text-[#17263A] placeholder:text-gray-400 border border-[#DCE6F2] rounded-xl p-4 outline-none focus:border-[#243E63] focus:ring-2 focus:ring-[#243E63]/10 transition"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="flex items-center gap-2 text-sm font-semibold text-[#243E63] mb-2">
                    <MapPin size={16} />
                    City
                  </label>

                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Your city"
                    className="w-full bg-white text-[#17263A] placeholder:text-gray-400 border border-[#DCE6F2] rounded-xl p-4 outline-none focus:border-[#243E63] focus:ring-2 focus:ring-[#243E63]/10 transition"
                  />
                </div>
              </div>

              {/* Address */}
              <div>
                <label className="flex items-center gap-2 text-sm font-semibold text-[#243E63] mb-2">
                  <MapPin size={16} />
                  Complete Delivery Address
                </label>

                <textarea
                  required
                  rows={4}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House number, street, area..."
                  className="w-full bg-white text-[#17263A] placeholder:text-gray-400 border border-[#DCE6F2] rounded-xl p-4 outline-none focus:border-[#243E63] focus:ring-2 focus:ring-[#243E63]/10 transition resize-none"
                />
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-lg font-bold text-[#17263A] mb-4">
                  Payment Method
                </h3>

                <div className="border-2 border-[#243E63] bg-[#F3F6FA] rounded-xl p-5 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-[#243E63] rounded-xl flex items-center justify-center">
                      <CreditCard className="text-white" size={23} />
                    </div>

                    <div>
                      <p className="font-bold text-[#17263A]">
                        Cash on Delivery
                      </p>
                      <p className="text-sm text-[#718096] mt-1">
                        Pay when your order arrives.
                      </p>
                    </div>
                  </div>

                  <div className="w-5 h-5 rounded-full border-[6px] border-[#243E63] bg-white shrink-0" />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-[#243E63] text-white py-4 rounded-xl font-bold tracking-wide hover:bg-[#17263A] transition disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting
                  ? "PROCESSING YOUR ORDER..."
                  : "PLACE YOUR ORDER"}
              </button>

              <p className="text-center text-xs text-[#718096]">
                Your order details will be securely submitted.
              </p>

            </form>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">

            <div className="bg-[#17263A] text-white rounded-2xl p-6 md:p-7 shadow-xl">

              <div className="flex items-center gap-3 mb-7">
                <ShoppingBag size={22} className="text-[#DCE6F2]" />

                <h2 className="text-xl font-bold">
                  Order Summary
                </h2>
              </div>

              <div className="space-y-5">
                {cartItems.map((item) => (
                  <div
                    key={`${item.id}-${item.size}`}
                    className="flex justify-between gap-4 border-b border-white/10 pb-5"
                  >
                    <div>
                      <p className="font-semibold text-white">
                        {item.name}
                      </p>

                      <p className="text-sm text-gray-400 mt-1">
                        Size: {item.size} × {item.quantity}
                      </p>
                    </div>

                    <p className="text-[#DCE6F2] font-semibold whitespace-nowrap">
                      Rs.{" "}
                      {(item.price * item.quantity).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6">
                <div className="flex justify-between text-gray-300">
                  <span>Subtotal</span>
                  <span>
                    Rs. {subtotal.toLocaleString()}
                  </span>
                </div>

                <div className="flex justify-between text-gray-300">
                  <span>Shipping</span>
                  <span className="text-[#DCE6F2] font-semibold">
                    FREE
                  </span>
                </div>
              </div>

              <div className="border-t border-white/20 mt-6 pt-6">
                <p className="text-gray-400 text-sm mb-2">
                  Total Amount
                </p>

                <h3 className="text-3xl font-bold text-white">
                  Rs. {subtotal.toLocaleString()}
                </h3>
              </div>
            </div>

            {/* Benefits */}
            <div className="bg-white border border-[#DCE6F2] rounded-2xl p-6 space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#DCE6F2] flex items-center justify-center">
                  <ShieldCheck size={20} className="text-[#243E63]" />
                </div>

                <div>
                  <p className="font-semibold text-[#17263A] text-sm">
                    Secure Checkout
                  </p>
                  <p className="text-xs text-[#718096] mt-1">
                    Protected order submission
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#DCE6F2] flex items-center justify-center">
                  <Truck size={20} className="text-[#243E63]" />
                </div>

                <div>
                  <p className="font-semibold text-[#17263A] text-sm">
                    Reliable Delivery
                  </p>
                  <p className="text-xs text-[#718096] mt-1">
                    Delivered to your doorstep
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-lg bg-[#DCE6F2] flex items-center justify-center">
                  <CreditCard size={20} className="text-[#243E63]" />
                </div>

                <div>
                  <p className="font-semibold text-[#17263A] text-sm">
                    Cash on Delivery
                  </p>
                  <p className="text-xs text-[#718096] mt-1">
                    Pay after receiving your order
                  </p>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
