
"use client";

import { useParams } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  Minus,
  Plus,
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RefreshCw,
  ArrowLeft,
} from "lucide-react";
import Link from "next/link";

import {
  useAppDispatch,
  useAppSelector,
} from "../../../Src/ReduxStore/hooks";

import { addToCart } from "../../../Src/ReduxStore/cartSlice";

import {
  addToWishlist,
  removeFromWishlist,
} from "../../../Src/ReduxStore/wishlistSlice";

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

export default function ProductDetailsPage() {
  const params = useParams();
  const productId = params.id as string;

  const dispatch = useAppDispatch();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retryCount, setRetryCount] = useState(0);

  const [selectedSize, setSelectedSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [addedMessage, setAddedMessage] = useState(false);

  const wishlistItems = useAppSelector(
    (state) => state.wishlist.items
  );

  // FETCH SINGLE PRODUCT
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `${API_BASE_URL}/api/products/${productId}`
        );

        const data: {
          success?: boolean;
          message?: string;
          product?: Product;
        } = await response.json();

        if (!response.ok || !data.success || !data.product) {
          throw new Error(
            data.message || `Product request failed (${response.status}).`
          );
        }

        setProduct(data.product);
      } catch (error) {
        console.error(error);
        setError(
          error instanceof Error
            ? `Unable to load product (${error.message}). Make sure the backend server and database are running, then try again.`
            : "Unable to load product. Make sure the backend server and database are running, then try again."
        );
      } finally {
        setLoading(false);
      }
    };

    if (productId) {
      fetchProduct();
    }
  }, [productId, retryCount]);

  const isWishlisted = wishlistItems.some(
    (item) => String(item.id) === productId
  );

  // WISHLIST
  const toggleWishlist = () => {
    if (!product) return;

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
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-4 bg-[#F3F6FA]">
        <div className="w-10 h-10 border-4 border-[#DCE6F2] border-t-[#243E63] rounded-full animate-spin" />
        <p className="text-sm tracking-widest text-[#718096]">
          LOADING PRODUCT...
        </p>
      </div>
    );
  }

  // ERROR
  if (error || !product) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center gap-5 px-6 text-center bg-[#F3F6FA]">
        <h1 className="text-xl font-semibold text-[#17263A]">
          {error || "Product Not Found"}
        </h1>

        {error && (
          <button
            onClick={() => setRetryCount((count) => count + 1)}
            className="bg-[#243E63] text-white px-7 py-3 rounded-md hover:bg-[#17263A] transition"
          >
            TRY AGAIN
          </button>
        )}

        <Link
          href="/products"
          className="text-sm text-[#243E63] underline"
        >
          Back to Shop
        </Link>
      </div>
    );
  }

  return (
    <main className="bg-[#F3F6FA] min-h-screen py-8 md:py-12">

      <div className="max-w-7xl mx-auto px-5 lg:px-12">

        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-sm text-[#718096] mb-7">
          <Link
            href="/products"
            className="flex items-center gap-2 hover:text-[#243E63] transition"
          >
            <ArrowLeft size={16} />
            Back to Shop
          </Link>

          <span>/</span>
          <span className="text-[#243E63]">{product.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16">

          {/* PRODUCT IMAGE */}
          <div className="relative">

            <div className="relative h-[420px] sm:h-[550px] lg:h-[650px] bg-white overflow-hidden rounded-xl border border-[#DCE6F2] group">

              <Image
                src={product.image}
                alt={product.name}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute top-5 left-5 bg-[#243E63] text-white text-[10px] tracking-[2px] px-4 py-2 rounded-sm">
                {product.category.toUpperCase()} COLLECTION
              </div>

              <button
                onClick={toggleWishlist}
                aria-label={
                  isWishlisted
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                className="absolute top-5 right-5 w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-md hover:scale-110 transition"
              >
                <Heart
                  size={21}
                  className={
                    isWishlisted
                      ? "fill-red-500 text-red-500"
                      : "text-[#243E63]"
                  }
                />
              </button>

            </div>

            <div className="grid grid-cols-3 gap-3 mt-4">

              <div className="bg-white border border-[#DCE6F2] rounded-lg p-3 text-center">
                <ShieldCheck className="mx-auto text-[#243E63] mb-2" size={22} />
                <p className="text-[10px] sm:text-xs text-[#718096]">
                  Quality Assured
                </p>
              </div>

              <div className="bg-white border border-[#DCE6F2] rounded-lg p-3 text-center">
                <Truck className="mx-auto text-[#243E63] mb-2" size={22} />
                <p className="text-[10px] sm:text-xs text-[#718096]">
                  Fast Delivery
                </p>
              </div>

              <div className="bg-white border border-[#DCE6F2] rounded-lg p-3 text-center">
                <RefreshCw className="mx-auto text-[#243E63] mb-2" size={22} />
                <p className="text-[10px] sm:text-xs text-[#718096]">
                  Easy Returns
                </p>
              </div>

            </div>
          </div>

          {/* PRODUCT INFORMATION */}
          <div className="flex flex-col justify-center bg-white border border-[#DCE6F2] rounded-xl p-6 sm:p-9 lg:p-10">

            <p className="text-xs font-semibold tracking-[3px] text-[#718096] uppercase mb-4">
              JAMAL FASHION HOUSE
            </p>

            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#17263A] leading-tight">
              {product.name}
            </h1>

            <div className="mt-6 flex items-center gap-4 flex-wrap">

              <p className="text-3xl font-bold text-[#243E63]">
                Rs. {product.price.toLocaleString("en-PK")}
              </p>

              <span
                className={`text-xs font-semibold px-3 py-2 rounded-full ${
                  product.stock > 0
                    ? "bg-[#E7F3EC] text-green-700"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {product.stock > 0
                  ? "IN STOCK"
                  : "OUT OF STOCK"}
              </span>

            </div>

            <div className="h-px bg-[#DCE6F2] my-7" />

            {/* DESCRIPTION */}
            <div>
              <h3 className="text-sm font-bold tracking-wide text-[#17263A] mb-3">
                PRODUCT DESCRIPTION
              </h3>

              <p className="text-sm text-[#718096] leading-7">
                {product.description}
              </p>
            </div>

            {/* SIZE */}
            <div className="mt-8">

              <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-[#17263A]">
                  SELECT SIZE
                </h3>

                <span className="text-sm text-[#243E63] font-semibold">
                  {selectedSize}
                </span>
              </div>

              <div className="flex gap-3">
                {["S", "M", "L", "XL"].map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-12 h-12 rounded-md border text-sm font-semibold transition-all duration-300 ${
                      selectedSize === size
                        ? "bg-[#243E63] text-white border-[#243E63] shadow-md"
                        : "bg-white text-[#243E63] border-[#DCE6F2] hover:border-[#243E63]"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>

            </div>

            {/* QUANTITY */}
            <div className="mt-8">

              <h3 className="text-sm font-bold text-[#17263A] mb-4">
                QUANTITY
              </h3>

              <div className="flex items-center border border-[#DCE6F2] rounded-md w-fit overflow-hidden">

                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                  className="p-3 text-[#243E63] hover:bg-[#F3F6FA] disabled:opacity-40 transition"
                >
                  <Minus size={16} />
                </button>

                <span className="px-6 text-sm font-semibold text-[#17263A]">
                  {quantity}
                </span>

                <button
                  onClick={() =>
                    setQuantity(Math.min(product.stock, quantity + 1))
                  }
                  disabled={quantity >= product.stock}
                  className="p-3 text-[#243E63] hover:bg-[#F3F6FA] disabled:opacity-40 transition"
                >
                  <Plus size={16} />
                </button>

              </div>

              <p className="text-xs text-[#718096] mt-2">
                {product.stock > 0
                  ? `${product.stock} items available`
                  : "Currently unavailable"}
              </p>

            </div>

            {/* ACTION BUTTONS */}
            <div className="flex gap-3 mt-8">

              <button
                disabled={product.stock <= 0}
                onClick={() => {
                  dispatch(
                    addToCart({
                      id: product._id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      size: selectedSize,
                      quantity,
                    })
                  );

                  setAddedMessage(true);
                  setTimeout(() => setAddedMessage(false), 2500);
                }}
                className="flex-1 flex items-center justify-center gap-3 bg-[#243E63] text-white py-4 px-4 rounded-md text-sm font-bold tracking-wide hover:bg-[#17263A] transition-all duration-300 disabled:opacity-40"
              >
                <ShoppingBag size={19} />
                {product.stock > 0 ? "ADD TO CART" : "OUT OF STOCK"}
              </button>

              <button
                onClick={toggleWishlist}
                aria-label={
                  isWishlisted
                    ? "Remove from wishlist"
                    : "Add to wishlist"
                }
                className="w-14 border border-[#DCE6F2] rounded-md flex items-center justify-center hover:border-[#243E63] hover:bg-[#F3F6FA] transition"
              >
                <Heart
                  size={22}
                  className={
                    isWishlisted
                      ? "fill-red-500 text-red-500"
                      : "text-[#243E63]"
                  }
                />
              </button>

            </div>

            {addedMessage && (
              <p className="mt-4 text-sm text-green-700 bg-green-50 border border-green-200 rounded-md p-3 text-center">
                Product added to cart successfully!
              </p>
            )}

            {/* BOTTOM INFO */}
            <div className="border-t border-[#DCE6F2] mt-8 pt-6">

              <p className="text-xs text-[#718096] text-center leading-6">
                Premium Quality · Secure Shopping · Easy Returns
              </p>

              <p className="text-[10px] text-[#A0AEC0] text-center tracking-[2px] mt-3">
                JAMAL STORE — FASHION WITH CONFIDENCE
              </p>

            </div>

          </div>
        </div>
      </div>
    </main>
  );
}
