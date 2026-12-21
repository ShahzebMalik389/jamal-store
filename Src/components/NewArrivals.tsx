
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const newProducts = [
  {
    id: 5,
    name: "Modern Casual Jacket",
    category: "Men's Collection",
    price: "Rs. 7,500",
    image:
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800",
  },
  {
    id: 6,
    name: "Elegant Summer Dress",
    category: "Women's Collection",
    price: "Rs. 6,200",
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800",
  },
  {
    id: 7,
    name: "Premium Streetwear",
    category: "Men's Collection",
    price: "Rs. 4,800",
    image:
      "https://images.unsplash.com/photo-1523398002811-999ca8dec234?w=800",
  },
];

export default function NewArrivals() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-[#f7f5f1]">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12">

          <div>
            <p className="text-xs tracking-[4px] text-amber-800 mb-4">
              JUST LANDED
            </p>

            <h2 className="text-3xl md:text-5xl font-serif">
              New Arrivals
            </h2>

            <p className="text-sm text-gray-500 mt-4">
              Fresh styles. New season. Endless possibilities.
            </p>
          </div>

          <Link
            href="/products"
            className="inline-flex items-center gap-2 mt-6 md:mt-0 text-xs tracking-[2px] border-b border-black pb-2 hover:text-amber-800 transition"
          >
            EXPLORE ALL
            <ArrowUpRight size={15} />
          </Link>

        </div>

        {/* Products */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {newProducts.map((product) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="group"
            >

              {/* Image */}
              <div className="relative h-[430px] overflow-hidden bg-white">

                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <span className="absolute top-5 left-5 bg-white px-4 py-2 text-[10px] tracking-widest">
                  NEW ARRIVAL
                </span>

                <div className="absolute bottom-5 right-5 bg-white p-3 rounded-full group-hover:bg-black group-hover:text-white transition">
                  <ArrowUpRight size={18} />
                </div>

              </div>

              {/* Product Info */}
              <div className="pt-5 flex justify-between items-start">

                <div>
                  <p className="text-xs text-gray-500 mb-2">
                    {product.category}
                  </p>

                  <h3 className="text-base font-medium">
                    {product.name}
                  </h3>
                </div>

                <p className="text-sm font-semibold whitespace-nowrap">
                  {product.price}
                </p>

              </div>

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}
