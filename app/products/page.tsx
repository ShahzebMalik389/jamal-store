
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Heart,
  SlidersHorizontal,
  ArrowUpDown,
  ShoppingBag,
  ArrowUpRight,
} from "lucide-react";

import {
  useAppDispatch,
  useAppSelector,
} from "../../Src/ReduxStore/hooks";

import {
  addToWishlist,
  removeFromWishlist,
} from "../../Src/ReduxStore/wishlistSlice";

interface Product {
  _id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  description: string;
  stock: number;
}

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL?.replace(/\/+$/, "") ||
  "http://localhost:5001";

export default function ProductsPage() {
  const dispatch = useAppDispatch();

  const wishlistItems = useAppSelector(
    (state) => state.wishlist.items
  );

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  // FETCH PRODUCTS
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/api/products`
        );

        const data: {
          success?: boolean;
          message?: string;
          products?: Product[];
        } | Product[] = await response.json();

        const fetchedProducts = Array.isArray(data)
          ? data
          : data.products;

        if (!response.ok || !Array.isArray(fetchedProducts)) {
          throw new Error(
            !Array.isArray(data) && data.message
              ? data.message
              : "Product server returned an invalid response."
          );
        }

        setProducts(fetchedProducts);
      } catch (error) {
        console.error("Products Fetch Error:", error);

        setError(
          error instanceof Error
            ? `Unable to connect to the product service (${error.message}). Make sure the backend server and database are running, then try again.`
            : "Unable to connect to the product service. Make sure the backend server and database are running, then try again."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [retryCount]);

  // DYNAMIC CATEGORIES
  const categories = [
    "All",
    ...new Set(products.map((product) => product.category)),
  ];

  // FILTER PRODUCTS
  let filteredProducts = products.filter((product) => {
    return (
      selectedCategory === "All" ||
      product.category === selectedCategory
    );
  });

  // SORT PRODUCTS
  if (sortOrder === "low-high") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => a.price - b.price
    );
  }

  if (sortOrder === "high-low") {
    filteredProducts = [...filteredProducts].sort(
      (a, b) => b.price - a.price
    );
  }

  // WISHLIST
  const toggleWishlist = (product: Product) => {
    const isWishlisted = wishlistItems.some(
      (item) => String(item.id) === product._id
    );

    if (isWishlisted) {
      dispatch(removeFromWishlist(product._id));
    } else {
      dispatch(
        addToWishlist({
          id: product._id,
          name: product.name,
          price: product.price,
          image: product.image,
        })
      );
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen bg-[#F3F6FA] flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-[#DCE6F2] border-t-[#243E63] rounded-full animate-spin mx-auto mb-5" />
          <p className="text-[#243E63] font-semibold tracking-wide">
            Loading Products...
          </p>
        </div>
      </div>
    );
  }

  // ERROR
  if (error) {
    return (
      <div className="min-h-screen bg-[#F3F6FA] flex flex-col items-center justify-center px-6">
        <h2 className="text-2xl font-sans font-bold text-[#17263A]">
          Unable to Load Products
        </h2>

        <p className="text-[#718096] mt-3 text-center max-w-lg">
          {error}
        </p>

        <button
          onClick={() => setRetryCount((count) => count + 1)}
          className="mt-6 bg-[#243E63] text-white px-8 py-3 font-semibold hover:bg-[#17263A] transition"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-[#F3F6FA]">

      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-12 py-4">

        {/* SECTION HEADING */}
        <div className="mb-10">
          <p className="text-[11px] tracking-[4px] font-bold text-[#243E63] mb-3">
            FIND YOUR PERFECT LOOK
          </p>

          <h2 className="text-3xl md:text-4xl font-sans font-bold tracking-tight text-[#17263A]">
            Our Collection
          </h2>
        </div>

        {/* CATEGORY FILTER AND SORTING */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 mb-10">

          {/* CATEGORIES */}
          <div>
            <div className="flex items-center gap-2 mb-4 text-[#243E63]">
              <SlidersHorizontal size={17} />
              <span className="text-xs font-bold tracking-[2px]">
                FILTER BY CATEGORY
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2.5 rounded-full text-xs font-semibold tracking-wide transition-all duration-300 ${
                    selectedCategory === category
                      ? "bg-[#243E63] text-white shadow-md"
                      : "bg-white text-[#243E63] border border-[#DCE6F2] hover:bg-[#DCE6F2] hover:border-[#243E63]/30"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* SORTING */}
          <div className="relative w-full lg:w-60 shrink-0">
            <ArrowUpDown
              size={17}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-[#243E63] pointer-events-none"
            />

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="w-full bg-white border border-[#DCE6F2] rounded-lg pl-11 pr-5 py-3.5 outline-none text-[#243E63] font-medium focus:border-[#243E63] cursor-pointer"
            >
              <option value="default">Default Sorting</option>
              <option value="low-high">Price: Low to High</option>
              <option value="high-low">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* PRODUCT COUNT */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-7 border-b border-[#DCE6F2] pb-5">

          <h2 className="text-xl font-sans font-bold text-[#17263A]">
            {selectedCategory === "All"
              ? "All Products"
              : selectedCategory}
          </h2>

          <p className="text-sm text-[#718096]">
            <span className="font-bold text-[#243E63]">
              {filteredProducts.length}
            </span>{" "}
            Products Found
          </p>
        </div>

        {/* PRODUCTS GRID */}
        {filteredProducts.length === 0 ? (

          <div className="bg-white border border-[#DCE6F2] rounded-xl text-center py-24 px-5">
            <ShoppingBag
              size={42}
              className="mx-auto text-[#243E63]/40 mb-5"
            />

            <h2 className="text-2xl font-sans font-bold text-[#17263A]">
              No Products Found
            </h2>

            <p className="text-[#718096] mt-3">
              No products available in this category.
            </p>
          </div>

        ) : (

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">

            {filteredProducts.map((product) => {

              const isWishlisted = wishlistItems.some(
                (item) => String(item.id) === product._id
              );

              return (
                <div
                  key={product._id}
                  className="group bg-white rounded-xl overflow-hidden border border-[#DCE6F2] hover:border-[#243E63]/30 shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-500"
                >

                  {/* PRODUCT IMAGE */}
                  <div className="relative h-[320px] bg-[#DCE6F2] overflow-hidden">

                    <Link
                      href={`/products/${product._id}`}
                      className="block h-full w-full"
                    >
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        unoptimized
                        sizes="(max-width: 768px) 100vw, 25vw"
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                    </Link>

                    {/* IMAGE OVERLAY */}
                    <div className="absolute inset-0 bg-[#17263A]/0 group-hover:bg-[#17263A]/25 transition-all duration-500 pointer-events-none" />

                    {/* WISHLIST */}
                    <button
                      onClick={() => toggleWishlist(product)}
                      aria-label={
                        isWishlisted
                          ? "Remove from wishlist"
                          : "Add to wishlist"
                      }
                      className="absolute top-4 right-4 z-10 bg-white/95 backdrop-blur-md rounded-full p-3 shadow-md hover:bg-[#243E63] hover:scale-110 transition-all duration-300"
                    >
                      <Heart
                        size={22}
                        className={
                          isWishlisted
                            ? "fill-red-500 text-red-500"
                            : "text-[#243E63] hover:text-white"
                        }
                      />
                    </button>

                    {/* STOCK LABEL */}
                    {product.stock <= 0 && (
                      <span className="absolute top-4 left-4 z-10 bg-red-600 text-white text-[10px] tracking-wider font-bold px-3 py-2 rounded">
                        OUT OF STOCK
                      </span>
                    )}

                    {/* HOVER VIEW DETAILS */}
                    <div className="absolute bottom-5 left-5 right-5 z-10 opacity-100 translate-y-0 md:opacity-0 md:translate-y-5 md:group-hover:opacity-100 md:group-hover:translate-y-0 transition-all duration-500">
                      <Link
                        href={`/products/${product._id}`}
                        className="flex items-center justify-center gap-2 w-full bg-white text-[#243E63] py-3.5 rounded-lg text-xs tracking-[2px] font-bold shadow-lg hover:bg-[#243E63] hover:text-white transition-all duration-300"
                      >
                        VIEW DETAILS
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>

                  </div>

                  {/* PRODUCT DETAILS */}
                  <div className="p-5">

                    <div className="flex items-center justify-between gap-3 mb-3">
                      <p className="text-[10px] tracking-[2px] text-[#718096] font-bold uppercase">
                        {product.category}
                      </p>

                      <span className={`text-[10px] font-semibold ${
                        product.stock > 0
                          ? "text-emerald-600"
                          : "text-red-500"
                      }`}>
                        {product.stock > 0
                          ? "IN STOCK"
                          : "SOLD OUT"}
                      </span>
                    </div>

                    <Link href={`/products/${product._id}`}>
                      <h3 className="font-sans font-bold text-lg text-[#17263A] group-hover:text-[#48678F] transition-colors line-clamp-1">
                        {product.name}
                      </h3>
                    </Link>

                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-[#DCE6F2]">
                      <p className="text-[#243E63] font-bold text-lg">
                        Rs. {product.price.toLocaleString("en-PK")}
                      </p>

                      <Link
                        href={`/products/${product._id}`}
                        aria-label={`View ${product.name}`}
                        className="w-9 h-9 rounded-full border border-[#DCE6F2] flex items-center justify-center text-[#243E63] hover:bg-[#243E63] hover:text-white hover:border-[#243E63] transition-all duration-300"
                      >
                        <ArrowUpRight size={17} />
                      </Link>
                    </div>

                  </div>
                </div>
              );
            })}

          </div>
        )}

      </div>
    </main>
  );
}
