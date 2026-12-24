
"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  Search,
  Plus,
  X,
  Trash2,
  Edit3,
  Package,
  Loader2,
  Boxes,
  Tag,
  AlertCircle,
  CheckCircle2,
  ImageIcon,
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { API_BASE_URL } from "../../../Src/lib/api";

interface Product {
  _id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  stock: number;
}

export default function AdminProductsPage() {
  const { user, token, isLoaded } = useAuth();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    price: "",
    category: "",
    image: "",
    stock: "",
  });

  // FETCH PRODUCTS
  useEffect(() => {
    if (!isLoaded) return;

    if (!user || !token) {
      router.push("/login");
      return;
    }

    const fetchProducts = async () => {
      try {
        const response = await fetch(
          `${API_BASE_URL}/api/products`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setProducts(data.products || []);
      } catch (error) {
        console.error(error);
        setError("Products load nahi ho sake.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [user, token, isLoaded, router]);

  // INPUT CHANGE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD PRODUCT
  const handleAddProduct = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!token) {
      setError("Please log in again before adding a product.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/products`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product add nahi hua.");
      }

      setProducts((prev) => [data.product, ...prev]);

      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: "",
      });

      setShowForm(false);
      setSuccess("Product successfully added!");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  // UPDATE PRODUCT
  const handleUpdateProduct = async (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();

    if (!editingProduct) return;

    if (!token) {
      setError("Please log in again before updating a product.");
      return;
    }

    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/products/${editingProduct._id}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            ...formData,
            price: Number(formData.price),
            stock: Number(formData.stock),
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product update nahi hua.");
      }

      setProducts((prev) =>
        prev.map((product) =>
          product._id === data.product._id ? data.product : product
        )
      );

      setEditingProduct(null);

      setFormData({
        name: "",
        description: "",
        price: "",
        category: "",
        image: "",
        stock: "",
      });

      setShowForm(false);
      setSuccess("Product successfully updated!");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  };

  // DELETE PRODUCT
  const handleDeleteProduct = async (id: string) => {
    if (!token) return;

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    setError("");
    setSuccess("");

    try {
      const response = await fetch(
        `${API_BASE_URL}/api/products/${id}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Product delete nahi hua.");
      }

      setProducts((prev) =>
        prev.filter((product) => product._id !== id)
      );

      setSuccess("Product successfully deleted!");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    }
  };

  // EDIT PRODUCT
  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);

    setFormData({
      name: product.name,
      description: product.description,
      price: String(product.price),
      category: product.category,
      image: product.image,
      stock: String(product.stock),
    });

    setShowForm(true);
    setError("");
    setSuccess("");
  };

  // TOGGLE FORM
  const handleFormToggle = () => {
    setShowForm((isOpen) => !isOpen);
    setEditingProduct(null);

    setFormData({
      name: "",
      description: "",
      price: "",
      category: "",
      image: "",
      stock: "",
    });

    setError("");
    setSuccess("");
  };

  // SEARCH
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  const lowStock = products.filter(
    (product) => product.stock <= 5
  ).length;

  if (!isLoaded || loading) {
    return (
      <div className="flex min-h-[300px] items-center justify-center gap-3 text-[#D6B36A]">
        <Loader2 size={22} className="animate-spin" />
        <span className="text-sm tracking-wider">
          Loading Products...
        </span>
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
            All Products
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your store products and inventory.
          </p>
        </div>

        <button
          onClick={handleFormToggle}
          className="flex items-center justify-center gap-2 rounded-lg border border-[#B18A45] bg-[#B18A45] px-5 py-3 text-xs font-semibold uppercase tracking-wider text-black transition hover:bg-transparent hover:text-[#D6B36A]"
        >
          {showForm ? <X size={17} /> : <Plus size={17} />}
          {showForm ? "Close Form" : "Add Product"}
        </button>

      </div>

      {/* MESSAGES */}
      {error && (
        <div className="flex items-center gap-3 rounded-lg border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-400">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      {success && (
        <div className="flex items-center gap-3 rounded-lg border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-400">
          <CheckCircle2 size={18} />
          {success}
        </div>
      )}

      {/* ADD / EDIT FORM */}
      {showForm && (
        <section className="overflow-hidden rounded-xl border border-[#B18A45]/20 bg-[#151515]">

          <div className="border-b border-white/10 px-5 py-5 sm:px-7">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B18A45]/20 bg-[#B18A45]/10 text-[#D6B36A]">
                {editingProduct ? <Edit3 size={19} /> : <Plus size={20} />}
              </div>

              <div>
                <h2 className="font-serif text-xl font-semibold text-white">
                  {editingProduct ? "Edit Product" : "Add New Product"}
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  Enter your product information below.
                </p>
              </div>
            </div>
          </div>

          <form
            onSubmit={
              editingProduct
                ? handleUpdateProduct
                : handleAddProduct
            }
            className="p-5 sm:p-7"
          >

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#D6B36A]">
                  Product Name
                </label>

                <input
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Enter product name"
                  className="w-full rounded-lg border border-white/10 bg-[#0D0D0D] p-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#B18A45]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#D6B36A]">
                  Price (Rs.)
                </label>

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="0.01"
                  step="0.01"
                  placeholder="Enter price"
                  className="w-full rounded-lg border border-white/10 bg-[#0D0D0D] p-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#B18A45]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#D6B36A]">
                  Category
                </label>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                  className="w-full rounded-lg border border-white/10 bg-[#0D0D0D] p-3 text-sm text-white outline-none transition focus:border-[#B18A45]"
                >
                  <option value="">Select Category</option>
                  <option value="Men">Men</option>
                  <option value="Women">Women</option>
                  <option value="Accessories">Accessories</option>
                </select>
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#D6B36A]">
                  Stock Quantity
                </label>

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  min="0"
                  step="1"
                  placeholder="Enter stock"
                  className="w-full rounded-lg border border-white/10 bg-[#0D0D0D] p-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#B18A45]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#D6B36A]">
                  Image URL
                </label>

                <input
                  type="url"
                  name="image"
                  value={formData.image}
                  onChange={handleChange}
                  required
                  placeholder="Paste product image URL"
                  className="w-full rounded-lg border border-white/10 bg-[#0D0D0D] p-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#B18A45]"
                />
              </div>

              <div className="md:col-span-2">
                <label className="mb-2 block text-[10px] font-semibold uppercase tracking-[1.5px] text-[#D6B36A]">
                  Description
                </label>

                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  placeholder="Enter product description"
                  className="w-full resize-y rounded-lg border border-white/10 bg-[#0D0D0D] p-3 text-sm text-white outline-none transition placeholder:text-gray-600 focus:border-[#B18A45]"
                />
              </div>

            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <button
                type="submit"
                disabled={saving}
                className="flex items-center gap-2 rounded-lg bg-[#B18A45] px-7 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#D6B36A] disabled:opacity-50"
              >
                {saving && <Loader2 size={15} className="animate-spin" />}

                {saving
                  ? editingProduct
                    ? "Updating..."
                    : "Adding..."
                  : editingProduct
                    ? "Update Product"
                    : "Save Product"}
              </button>

              <button
                type="button"
                onClick={handleFormToggle}
                className="rounded-lg border border-white/10 px-6 py-3 text-xs font-semibold uppercase tracking-wider text-gray-400 transition hover:border-white/30 hover:text-white"
              >
                Cancel
              </button>
            </div>

          </form>
        </section>
      )}

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">

        <div className="rounded-xl border border-[#B18A45]/20 bg-[#151515] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Total Products
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-[#D6B36A]">
                {products.length}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Products in your store
              </p>
            </div>

            <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#B18A45]/20 bg-[#B18A45]/10">
              <Boxes size={23} className="text-[#D6B36A]" />
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#151515] p-5">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Categories
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-white">
                {new Set(products.map((p) => p.category)).size}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Available product categories
              </p>
            </div>

            <Tag size={24} className="text-[#D6B36A]" />
          </div>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#151515] p-5 sm:col-span-2 lg:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[2px] text-gray-500">
                Low Stock
              </p>

              <h2 className="mt-3 font-serif text-4xl font-semibold text-amber-400">
                {lowStock}
              </h2>

              <p className="mt-2 text-xs text-gray-500">
                Products with 5 or fewer items
              </p>
            </div>

            <Package size={24} className="text-amber-400" />
          </div>
        </div>

      </div>

      {/* PRODUCT LIST */}
      <section className="overflow-hidden rounded-xl border border-white/10 bg-[#151515]">

        <div className="flex flex-col justify-between gap-4 border-b border-white/10 px-5 py-5 sm:flex-row sm:items-center">

          <div>
            <h2 className="font-serif text-xl font-semibold text-white">
              Product Inventory
            </h2>

            <p className="mt-1 text-xs text-gray-500">
              View and manage all store products.
            </p>
          </div>

          <div className="relative w-full sm:max-w-[280px]">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#B18A45]"
            />

            <input
              type="text"
              placeholder="Search products..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-[#0D0D0D] py-2.5 pl-10 pr-4 text-xs text-white outline-none transition placeholder:text-gray-600 focus:border-[#B18A45]"
            />
          </div>

        </div>

        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <Package
              size={35}
              className="mx-auto mb-3 text-[#B18A45]/50"
            />

            <p className="font-serif text-lg text-white">
              No Products Found
            </p>

            <p className="mt-1 text-xs text-gray-500">
              Try another search or add a new product.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[850px] text-left">

              <thead className="bg-[#0D0D0D]">
                <tr className="text-[10px] uppercase tracking-[1.5px] text-[#B18A45]">
                  <th className="px-5 py-4 font-semibold">Product</th>
                  <th className="px-5 py-4 font-semibold">Category</th>
                  <th className="px-5 py-4 font-semibold">Price</th>
                  <th className="px-5 py-4 font-semibold">Stock</th>
                  <th className="px-5 py-4 font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/[0.06]">

                {filteredProducts.map((product) => (
                  <tr
                    key={product._id}
                    className="transition hover:bg-white/[0.025]"
                  >

                    {/* PRODUCT */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">

                        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-white/10 bg-[#0D0D0D]">
                          {product.image ? (
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              sizes="56px"
                              className="object-cover"
                            />
                          ) : (
                            <ImageIcon size={20} className="text-gray-600" />
                          )}
                        </div>

                        <div className="max-w-[230px]">
                          <p className="text-sm font-semibold text-white">
                            {product.name}
                          </p>

                          <p className="mt-1 line-clamp-2 text-xs leading-5 text-gray-500">
                            {product.description}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* CATEGORY */}
                    <td className="px-5 py-4">
                      <span className="inline-flex rounded-md border border-[#B18A45]/20 bg-[#B18A45]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#D6B36A]">
                        {product.category}
                      </span>
                    </td>

                    {/* PRICE */}
                    <td className="px-5 py-4">
                      <p className="whitespace-nowrap font-serif text-base font-semibold text-[#D6B36A]">
                        Rs. {product.price.toLocaleString()}
                      </p>
                    </td>

                    {/* STOCK */}
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-md border px-3 py-1.5 text-xs font-semibold ${
                          product.stock <= 5
                            ? "border-red-500/20 bg-red-500/10 text-red-400"
                            : "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                        }`}
                      >
                        {product.stock} Units
                      </span>
                    </td>

                    {/* ACTIONS */}
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">

                        <button
                          onClick={() => handleEditProduct(product)}
                          title="Edit Product"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#B18A45]/20 bg-[#B18A45]/10 text-[#D6B36A] transition hover:bg-[#B18A45] hover:text-black"
                        >
                          <Edit3 size={15} />
                        </button>

                        <button
                          onClick={() => handleDeleteProduct(product._id)}
                          title="Delete Product"
                          className="flex h-9 w-9 items-center justify-center rounded-lg border border-red-500/20 bg-red-500/10 text-red-400 transition hover:bg-red-500 hover:text-white"
                        >
                          <Trash2 size={15} />
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-white/10 px-5 py-4">
          <p className="text-xs text-gray-500">
            Showing{" "}
            <span className="font-semibold text-[#D6B36A]">
              {filteredProducts.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-white">
              {products.length}
            </span>{" "}
            products
          </p>
        </div>

      </section>

    </main>
  );
}
