
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft,
  Package,
  DollarSign,
  TrendingUp,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { API_BASE_URL } from "../../../Src/lib/api";

interface SoldProduct {
  name: string;
  image?: string;
  quantity: number;
  revenue: number;
}

export default function SoldProductsPage() {
  const { user, token, isLoaded } = useAuth();
  const router = useRouter();

  const [products, setProducts] = useState<SoldProduct[]>([]);
  const [totalSold, setTotalSold] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!isLoaded) return;

    if (!user || !token) {
      router.push("/login");
      return;
    }

    const fetchProducts = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/admin/sold-products`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();

        setProducts(data.products || []);
        setTotalSold(data.totalProductsSold || 0);
      } catch (error) {
        console.error("Sold Products Error:", error);
        setError("Products load nahi ho sake.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [user, token, isLoaded, router]);

  const totalRevenue = products.reduce(
    (sum, product) => sum + Number(product.revenue || 0),
    0
  );

  if (!isLoaded || loading) {
    return (
      <div className="min-h-screen bg-[#090909] flex items-center justify-center text-[#D6B36A]">
        Loading Products...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090909] p-5 md:p-10">

      {/* Back Button */}
      <Link
        href="/admin"
        className="inline-flex items-center gap-2 text-[#B18A45] hover:text-[#D6B36A] mb-8 transition"
      >
        <ArrowLeft size={18} />
        <span className="text-sm font-medium">
          Back to Dashboard
        </span>
      </Link>

      {/* Page Heading */}
      <div className="mb-9">
        <p className="text-[#B18A45] text-xs tracking-[4px] uppercase mb-3">
          Jamal Store / Inventory
        </p>

        <h1 className="text-3xl md:text-4xl font-serif text-white">
          Products <span className="text-[#D6B36A]">Sold</span>
        </h1>

        <p className="text-gray-500 text-sm mt-3">
          Track your store's sold products and revenue.
        </p>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-950/40 border border-red-900 text-red-400 p-4 rounded-xl mb-6 text-sm">
          {error}
        </div>
      )}

      {/* Statistics */}
      <div className="grid sm:grid-cols-2 gap-5">

        <div className="bg-[#151515] border border-[#292929] rounded-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm">
                Total Items Sold
              </p>

              <h2 className="text-3xl font-serif text-white mt-4">
                {totalSold.toLocaleString()}
              </h2>
            </div>

            <div className="bg-[#B18A45]/10 p-3 rounded-lg">
              <Package className="text-[#D6B36A]" size={25} />
            </div>
          </div>
        </div>

        <div className="bg-[#151515] border border-[#292929] rounded-xl p-6">
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-400 text-sm">
                Total Revenue
              </p>

              <h2 className="text-2xl md:text-3xl font-serif text-[#D6B36A] mt-4">
                Rs. {totalRevenue.toLocaleString()}
              </h2>
            </div>

            <div className="bg-[#B18A45]/10 p-3 rounded-lg">
              <DollarSign className="text-[#D6B36A]" size={25} />
            </div>
          </div>
        </div>

      </div>

      {/* Products Table */}
      <div className="bg-[#151515] border border-[#292929] rounded-xl mt-9 overflow-hidden">

        <div className="p-5 md:p-6 border-b border-[#292929]">
          <div className="flex items-center gap-3">
            <TrendingUp className="text-[#D6B36A]" size={21} />

            <div>
              <h2 className="text-lg font-serif text-white">
                Sold Products List
              </h2>

              <p className="text-gray-500 text-xs mt-1">
                Product-wise sales performance
              </p>
            </div>
          </div>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-14">
            <Package
              size={35}
              className="text-gray-600 mx-auto mb-3"
            />

            <p className="text-gray-400">
              No sold products found.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left">

              <thead className="bg-[#0D0D0D] text-[#D6B36A]">
                <tr className="text-xs uppercase tracking-wider">
                  <th className="p-5 font-medium">Product</th>
                  <th className="p-5 font-medium">Quantity Sold</th>
                  <th className="p-5 font-medium">Revenue</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product, index) => (
                  <tr
                    key={`${product.name}-${index}`}
                    className="border-t border-[#292929] hover:bg-[#1c1c1c] transition"
                  >
                    <td className="p-5">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#B18A45]/10 p-2 rounded-lg">
                          <Package
                            size={18}
                            className="text-[#D6B36A]"
                          />
                        </div>

                        <span className="font-medium text-white text-sm">
                          {product.name}
                        </span>
                      </div>
                    </td>

                    <td className="p-5">
                      <span className="text-gray-300 text-sm">
                        {product.quantity}
                      </span>
                    </td>

                    <td className="p-5">
                      <span className="text-[#D6B36A] font-semibold text-sm">
                        Rs. {Number(product.revenue || 0).toLocaleString()}
                      </span>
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
