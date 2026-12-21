
"use client";

import Image from "next/image";
import Link from "next/link";
import { useAppDispatch, useAppSelector } from "../../Src/ReduxStore/hooks";
import {
  removeFromCart,
  updateQuantity,
} from "../../Src/ReduxStore/cartSlice";
import {
  ShoppingBag,
  Trash2,
  ArrowRight,
  Truck,
  ShieldCheck,
  Minus,
  Plus,
} from "lucide-react";

export default function CartPage() {
  const dispatch = useAppDispatch();

  const cartItems = useAppSelector(
    (state) => state.cart.items
  );

  const subtotal = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  if (cartItems.length === 0) {
    return (
      <section className="min-h-[75vh] bg-[#F3F6FA] flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <div className="w-24 h-24 rounded-full bg-white border border-[#DCE6F2] flex items-center justify-center mx-auto mb-7">
            <ShoppingBag size={40} className="text-[#243E63]" />
          </div>

          <p className="text-xs tracking-[4px] text-[#718096] font-semibold mb-3">
            JAMAL FASHION HOUSE
          </p>

          <h1 className="text-3xl font-bold text-[#17263A]">
            Your Cart is Empty
          </h1>

          <p className="text-[#718096] mt-4 mb-8 text-sm leading-7">
            Your shopping bag is waiting for something special.
            Explore our latest collection.
          </p>

          <Link
            href="/products"
            className="inline-flex items-center gap-3 bg-[#243E63] text-white px-8 py-4 text-sm font-bold hover:bg-[#17263A] transition"
          >
            EXPLORE PRODUCTS
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen bg-[#F3F6FA] py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-5 lg:px-12">

        {/* HEADER */}
        <div className="mb-10">
          <p className="text-xs tracking-[4px] text-[#718096] font-bold">
            JAMAL FASHION HOUSE
          </p>

          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3 mt-3">
            <div>
              <h1 className="text-3xl sm:text-4xl font-bold text-[#17263A]">
                Shopping Bag
              </h1>
              <p className="text-sm text-[#718096] mt-2">
                Review your selected products before checkout.
              </p>
            </div>

            <p className="text-sm font-semibold text-[#243E63]">
              {totalItems} {totalItems === 1 ? "ITEM" : "ITEMS"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* CART ITEMS */}
          <div className="lg:col-span-2">

            <div className="flex items-center justify-between mb-5 pb-4 border-b border-[#DCE6F2]">
              <h2 className="text-sm font-bold tracking-widest text-[#17263A]">
                YOUR ITEMS
              </h2>
              <span className="text-xs text-[#718096]">
                {cartItems.length} PRODUCTS
              </span>
            </div>

            <div className="space-y-4">

              {cartItems.map((item) => (
                <div
                  key={`${item.id}-${item.size}`}
                  className="relative bg-white border border-[#DCE6F2] rounded-lg p-3 sm:p-4 flex flex-col sm:flex-row gap-4 sm:gap-5 hover:border-[#AABBD0] hover:shadow-md transition-all duration-300"
                >

                  {/* IMAGE */}
                  <Link
                    href={`/products/${item.id}`}
                    className="relative w-full sm:w-32 h-48 sm:h-36 shrink-0 overflow-hidden rounded-md bg-[#F3F6FA]"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, 128px"
                      className="object-cover hover:scale-105 transition-transform duration-500"
                    />
                  </Link>

                  {/* DETAILS */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between">

                    <div className="pr-8">
                      <p className="text-[10px] font-bold tracking-[2px] text-[#718096] uppercase">
                        JAMAL COLLECTION
                      </p>

                      <Link href={`/products/${item.id}`}>
                        <h3 className="text-base sm:text-lg font-bold text-[#17263A] mt-2 hover:text-[#243E63] transition">
                          {item.name}
                        </h3>
                      </Link>

                      <div className="flex items-center gap-3 mt-3">
                        <span className="text-xs text-[#718096]">
                          Size
                        </span>
                        <span className="bg-[#F3F6FA] border border-[#DCE6F2] text-[#243E63] text-xs font-bold px-3 py-1">
                          {item.size}
                        </span>
                      </div>

                      <p className="text-sm font-bold text-[#243E63] mt-3">
                        Rs. {item.price.toLocaleString("en-PK")}
                      </p>
                    </div>

                    {/* QUANTITY */}
                    <div className="flex items-center gap-4 mt-5">
                      <div className="flex items-center bg-[#F3F6FA] border border-[#DCE6F2] rounded-md">

                        <button
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                size: item.size,
                                quantity: item.quantity - 1,
                              })
                            )
                          }
                          disabled={item.quantity <= 1}
                          aria-label="Decrease quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#243E63] hover:bg-[#DCE6F2] disabled:opacity-40"
                        >
                          <Minus size={14} />
                        </button>

                        <span className="w-9 text-center text-sm font-bold text-[#17263A]">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            dispatch(
                              updateQuantity({
                                id: item.id,
                                size: item.size,
                                quantity: item.quantity + 1,
                              })
                            )
                          }
                          aria-label="Increase quantity"
                          className="w-9 h-9 flex items-center justify-center text-[#243E63] hover:bg-[#DCE6F2]"
                        >
                          <Plus size={14} />
                        </button>

                      </div>

                      <span className="text-xs text-[#718096]">
                        Quantity
                      </span>
                    </div>

                  </div>

                  {/* REMOVE */}
                  <button
                    onClick={() =>
                      dispatch(
                        removeFromCart({
                          id: item.id,
                          size: item.size,
                        })
                      )
                    }
                    aria-label="Remove item"
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#F3F6FA] text-[#718096] flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition"
                  >
                    <Trash2 size={16} />
                  </button>

                  {/* ITEM TOTAL */}
                  <div className="sm:min-w-[125px] sm:border-l sm:border-[#DCE6F2] sm:pl-5 flex sm:flex-col items-center sm:items-end justify-between sm:justify-center border-t border-[#DCE6F2] sm:border-t-0 pt-3 sm:pt-0">
                    <p className="text-xs text-[#718096]">
                      ITEM TOTAL
                    </p>

                    <p className="text-lg font-bold text-[#17263A]">
                      Rs. {(item.price * item.quantity).toLocaleString("en-PK")}
                    </p>
                  </div>

                </div>
              ))}

            </div>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#243E63] hover:text-[#718096] mt-7 transition"
            >
              <ArrowRight size={17} className="rotate-180" />
              CONTINUE SHOPPING
            </Link>

          </div>

          {/* ORDER SUMMARY */}
          <div className="space-y-5">

            <div className="bg-[#17263A] text-white rounded-lg p-6 sm:p-7 lg:sticky lg:top-8">

              <p className="text-[10px] tracking-[4px] text-[#AFC2DB] font-semibold">
                YOUR PURCHASE
              </p>

              <h2 className="text-2xl font-bold mt-3 mb-8">
                Order Summary
              </h2>

              <div className="flex justify-between mb-5 text-sm text-[#DCE6F2]">
                <span>Total Items</span>
                <span>{totalItems}</span>
              </div>

              <div className="flex justify-between mb-5 text-sm text-[#DCE6F2]">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString("en-PK")}</span>
              </div>

              <div className="flex justify-between mb-7 text-sm text-[#DCE6F2]">
                <span>Shipping</span>
                <span className="text-[#B9D5F5] font-semibold">FREE</span>
              </div>

              <div className="border-t border-white/20 pt-6">
                <p className="text-xs text-[#AFC2DB]">
                  Total Amount
                </p>

                <h3 className="text-3xl font-bold mt-2">
                  Rs. {subtotal.toLocaleString("en-PK")}
                </h3>
              </div>

              <Link
                href="/checkout"
                className="mt-8 w-full bg-white text-[#243E63] py-4 px-3 flex items-center justify-center gap-3 text-xs font-bold tracking-wider hover:bg-[#DCE6F2] transition"
              >
                PROCEED TO CHECKOUT
                <ArrowRight size={17} />
              </Link>

              <p className="text-[10px] text-center text-[#AFC2DB] mt-5 tracking-widest">
                SECURE AND EASY CHECKOUT
              </p>

            </div>

            {/* FEATURES */}
          

          </div>
        </div>
      </div>
    </section>
  );
}
