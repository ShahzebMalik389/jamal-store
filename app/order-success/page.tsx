
"use client";

import Link from "next/link";
import {
  CheckCircle,
  ShoppingBag,
  PackageCheck,
  ArrowRight,
  ShieldCheck,
  Truck,
} from "lucide-react";

export default function OrderSuccess() {
  return (
    <section className="min-h-screen bg-[#F3F6FA] flex items-center justify-center px-5 py-16">

      <div className="max-w-2xl w-full">

        {/* Success Card */}
        <div className="bg-white border border-[#DCE6F2] rounded-3xl shadow-sm overflow-hidden">

          {/* Top Navy Section */}
          <div className="bg-[#17263A] px-6 py-12 md:py-14 text-center relative">

            <div className="absolute top-0 left-0 w-40 h-40 bg-white/5 rounded-full -translate-x-16 -translate-y-16" />

            <div className="absolute bottom-0 right-0 w-48 h-48 bg-white/5 rounded-full translate-x-20 translate-y-20" />

            <div className="relative z-10">

              <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mx-auto mb-7 shadow-lg">
                <CheckCircle
                  size={58}
                  strokeWidth={1.8}
                  className="text-[#243E63]"
                />
              </div>

              <p className="text-[#DCE6F2] text-xs md:text-sm font-bold tracking-[4px] uppercase mb-4">
                Order Confirmed
              </p>

              <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Thank You!
              </h1>

              <p className="text-gray-300 text-sm md:text-base max-w-md mx-auto leading-7">
                Your order has been placed successfully.
                We appreciate your trust in Jamal Store.
              </p>

            </div>
          </div>

          {/* Content */}
          <div className="px-6 py-9 md:px-12 md:py-11 text-center">

            <h2 className="text-xl md:text-2xl font-bold text-[#17263A] mb-3">
              Your Order is Confirmed
            </h2>

            <p className="text-[#718096] text-sm leading-7 max-w-md mx-auto mb-9">
              Our team will start processing your order.
              Please keep your phone available for delivery updates.
            </p>

            {/* What's Next */}
            <div className="bg-[#F3F6FA] border border-[#DCE6F2] rounded-2xl p-5 md:p-6 text-left mb-8">

              <h3 className="font-bold text-[#17263A] mb-6">
                What Happens Next?
              </h3>

              <div className="space-y-6">

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0">
                    <PackageCheck
                      size={23}
                      className="text-[#243E63]"
                    />
                  </div>

                  <div>
                    <p className="font-semibold text-[#17263A] text-sm">
                      Order Processing
                    </p>
                    <p className="text-xs text-[#718096] mt-1">
                      We are preparing your order.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0">
                    <Truck
                      size={23}
                      className="text-[#243E63]"
                    />
                  </div>

                  <div>
                    <p className="font-semibold text-[#17263A] text-sm">
                      Order Delivery
                    </p>
                    <p className="text-xs text-[#718096] mt-1">
                      Your package will be delivered to your address.
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shrink-0">
                    <ShieldCheck
                      size={23}
                      className="text-[#243E63]"
                    />
                  </div>

                  <div>
                    <p className="font-semibold text-[#17263A] text-sm">
                      Cash on Delivery
                    </p>
                    <p className="text-xs text-[#718096] mt-1">
                      Pay when you receive your order.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Buttons */}
            <div className="space-y-3">

              <Link
                href="/products"
                className="w-full bg-[#243E63] text-white py-4 px-6 rounded-xl flex items-center justify-center gap-3 hover:bg-[#17263A] transition font-semibold"
              >
                <ShoppingBag size={19} />
                Continue Shopping
                <ArrowRight size={18} />
              </Link>

              <Link
                href="/orders"
                className="w-full bg-white border border-[#DCE6F2] text-[#243E63] py-4 px-6 rounded-xl flex items-center justify-center gap-2 hover:bg-[#F3F6FA] transition font-semibold"
              >
                View Order History
              </Link>

            </div>

            <p className="text-xs text-[#718096] mt-8">
              Thank you for choosing Jamal Store.
            </p>

          </div>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-[#718096] mt-6 tracking-wide">
          JAMAL STORE · FASHION HOUSE
        </p>

      </div>
    </section>
  );
}
