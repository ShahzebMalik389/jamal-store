
"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Trash2, ArrowRight } from "lucide-react";
import { useAppDispatch, useAppSelector } from "../../Src/ReduxStore/hooks";
import { removeFromWishlist } from "../../Src/ReduxStore/wishlistSlice";

export default function WishlistPage() {
  const dispatch = useAppDispatch();

  const wishlistItems = useAppSelector(
    (state) => state.wishlist.items
  );

  return (
    <main className="min-h-screen bg-[#F3F6FA] py-12 md:py-16">
      <section className="max-w-7xl mx-auto px-5 md:px-8">

        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-[#DCE6F2] mx-auto mb-4">
            <Heart size={27} className="text-[#243E63]" />
          </div>

          <h1 className="text-3xl md:text-4xl font-bold text-[#17263A] text-center">
            My Wishlist
          </h1>

          <p className="text-sm text-[#718096] mt-2 text-center">
            Your favourite products, saved for later.
          </p>
        </div>

        {/* Empty Wishlist */}
        {wishlistItems.length === 0 ? (
          <div className="bg-white border border-[#DCE6F2] rounded-2xl text-center py-16 px-6 shadow-sm">

            <div className="w-16 h-16 rounded-xl bg-[#F3F6FA] flex items-center justify-center mx-auto mb-5">
              <ShoppingBag
                size={30}
                className="text-[#243E63]"
              />
            </div>

            <h2 className="text-xl font-bold text-[#17263A]">
              Your Wishlist is Empty
            </h2>

            <p className="text-sm text-[#718096] mt-2 mb-6">
              You haven't saved any favourite products yet.
            </p>

            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-[#243E63] text-white px-6 py-3 rounded-xl hover:bg-[#17263A] transition text-sm font-semibold"
            >
              Explore Products
              <ArrowRight size={17} />
            </Link>
          </div>
        ) : (
          <>
            {/* Wishlist Count */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-[#17263A]">
                  Saved Products
                </h2>

                <p className="text-sm text-[#718096] mt-1">
                  {wishlistItems.length} Favourite Products
                </p>
              </div>

              <div className="bg-white border border-[#DCE6F2] rounded-lg px-4 py-2">
                <span className="text-sm font-semibold text-[#243E63]">
                  {wishlistItems.length} Items
                </span>
              </div>
            </div>

            {/* Products Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">

              {wishlistItems.map((item) => (
                <div
                  key={item.id}
                  className="bg-white border border-[#DCE6F2] rounded-xl overflow-hidden shadow-sm hover:shadow-md transition group"
                >

                  {/* Product Image */}
                  <Link
                    href={`/products/${item.id}`}
                    className="block relative h-[230px] bg-[#F3F6FA] overflow-hidden"
                  >
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition duration-500"
                    />

                    <div className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white shadow-sm flex items-center justify-center">
                      <Heart
                        size={17}
                        className="text-[#243E63] fill-[#243E63]"
                      />
                    </div>
                  </Link>

                  {/* Product Info */}
                  <div className="p-4">

                    <Link href={`/products/${item.id}`}>
                      <h2 className="text-sm font-bold text-[#17263A] hover:text-[#243E63] transition line-clamp-1">
                        {item.name}
                      </h2>
                    </Link>

                    <p className="text-[#243E63] font-bold text-base mt-2">
                      Rs. {item.price.toLocaleString("en-PK")}
                    </p>

                    {/* Actions */}
                    <div className="flex gap-2 mt-4">

                      <Link
                        href={`/products/${item.id}`}
                        className="flex-1 text-center bg-[#243E63] text-white py-2.5 rounded-lg hover:bg-[#17263A] transition text-xs font-semibold flex items-center justify-center gap-2"
                      >
                        View Product
                        <ArrowRight size={15} />
                      </Link>

                      <button
                        onClick={() =>
                          dispatch(removeFromWishlist(item.id))
                        }
                        className="w-10 h-10 shrink-0 flex items-center justify-center rounded-lg border border-[#DCE6F2] text-red-500 hover:bg-red-50 hover:border-red-200 transition"
                        aria-label="Remove from wishlist"
                      >
                        <Trash2 size={17} />
                      </button>

                    </div>
                  </div>
                </div>
              ))}

            </div>
          </>
        )}

      </section>
    </main>
  );
}
