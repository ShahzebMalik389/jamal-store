
import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingBag } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Classic Beige Blazer",
    category: "Men's Clothing",
    price: 8500,
    oldPrice: 10500,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=700",
    tag: "BEST SELLER",
  },
  {
    id: 2,
    name: "Premium Casual Shirt",
    category: "Men's Clothing",
    price: 4200,
    oldPrice: 5500,
    image: "https://images.unsplash.com/photo-1603252110481-7ba873bf42ab?w=700",
    tag: "NEW",
  },
  {
    id: 3,
    name: "Elegant Women Outfit",
    category: "Women's Clothing",
    price: 6800,
    oldPrice: 8000,
    image: "https://images.unsplash.com/photo-1532453288672-3a27e9be9efd?q=80&w=464&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D",
    tag: "POPULAR",
  },
  {
    id: 4,
    name: "Luxury Fashion Bag",
    category: "Accessories",
    price: 5500,
    oldPrice: 7000,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=700",
    tag: "TRENDING",
  },
];

export default function FeaturedProducts() {
  return (
    <section className="py-24 px-6 lg:px-12 bg-white">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12">

          <div>
            <p className="text-xs tracking-[4px] text-amber-800 mb-4">
              HANDPICKED FOR YOU
            </p>

            <h2 className="text-3xl md:text-5xl font-serif">
              Featured Products
            </h2>

            <p className="text-gray-500 text-sm mt-4">
              Discover our most loved fashion pieces.
            </p>
          </div>

          <Link
            href="/products"
            className="mt-6 md:mt-0 text-xs tracking-[2px] border-b border-black pb-2 hover:text-amber-700 hover:border-amber-700 transition"
          >
            VIEW ALL PRODUCTS →
          </Link>

        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">

          {products.map((product) => (
            <div key={product.id} className="group">

              {/* Product Image */}
              <div className="relative h-[350px] overflow-hidden bg-[#f5f3ef]">

                <Link href={`/products/${product.id}`}>
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </Link>

                {/* Tag */}
                <span className="absolute top-4 left-4 bg-white px-3 py-2 text-[10px] tracking-widest">
                  {product.tag}
                </span>

                {/* Wishlist */}
                <button
                  aria-label="Add to wishlist"
                  className="absolute top-4 right-4 bg-white p-3 rounded-full hover:bg-black hover:text-white transition"
                >
                  <Heart size={17} />
                </button>

                {/* Add to Cart */}
                <button
                  className="absolute bottom-0 left-0 w-full bg-black text-white py-4 text-xs tracking-widest translate-y-full group-hover:translate-y-0 transition-transform duration-300 flex justify-center items-center gap-2"
                >
                  <ShoppingBag size={16} />
                  ADD TO CART
                </button>

              </div>

              {/* Product Info */}
              <div className="pt-5">

                <p className="text-xs text-gray-500 mb-2">
                  {product.category}
                </p>

                <Link href={`/products/${product.id}`}>
                  <h3 className="text-sm font-medium hover:text-amber-800 transition">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-center gap-3 mt-3">
                  <span className="font-semibold text-sm">
                    Rs. {product.price.toLocaleString()}
                  </span>

                  <span className="text-gray-400 text-sm line-through">
                    Rs. {product.oldPrice.toLocaleString()}
                  </span>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>

    </section>
  );
}
