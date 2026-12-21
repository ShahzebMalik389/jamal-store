
import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    name: "MEN COLLECTION",
    subtitle: "Explore Men's Fashion",
    image:
      "https://images.unsplash.com/photo-1617137968427-85924c800a22?w=800",
    link: "/products?category=men",
  },
  {
    name: "WOMEN COLLECTION",
    subtitle: "Discover Your Style",
    image:
      "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800",
    link: "/products?category=women",
  },
  {
    name: "ACCESSORIES",
    subtitle: "Complete Your Look",
    image:
      "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800",
    link: "/products?category=accessories",
  },
];

export default function Categories() {
  return (
    <section className="py-20 md:py-24 px-5 sm:px-6 lg:px-12 bg-[#F3F6FA]">

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <div className="text-center mb-14">

          <p className="text-[11px] md:text-xs tracking-[4px] font-semibold text-[#243E63] mb-4">
            EXPLORE OUR COLLECTION
          </p>

          <h2 className="text-3xl md:text-5xl font-sans font-semibold text-[#17263A]">
            Shop By Category
          </h2>

          <div className="w-16 h-[2px] bg-[#243E63] mx-auto mt-5 mb-5" />

          <p className="text-[#718096] text-sm md:text-base">
            Find your perfect style from our latest collections.
          </p>

        </div>

        {/* Category Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">

          {categories.map((category) => (
            <Link
              href={category.link}
              key={category.name}
              className="group relative h-[420px] md:h-[450px] overflow-hidden rounded-sm shadow-md hover:shadow-xl transition-all duration-500"
            >

              {/* Image */}
              <Image
                src={category.image}
                alt={category.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* Navy Overlay */}
              <div className="absolute inset-0 bg-[#17263A]/35 group-hover:bg-[#17263A]/65 transition-all duration-500" />

              {/* Card Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white text-center px-4">

                <p className="text-[11px] tracking-[3px] uppercase text-white/85 mb-5">
                  {category.subtitle}
                </p>

                <h3 className="text-2xl md:text-3xl font-serif tracking-wider font-semibold">
                  {category.name}
                </h3>

                <span className="mt-7 px-7 py-3 border border-white/80 text-[10px] tracking-[3px] font-semibold group-hover:bg-white group-hover:text-[#243E63] transition-all duration-300">
                  EXPLORE NOW →
                </span>

              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0 w-0 h-1 bg-white group-hover:w-full transition-all duration-500" />

            </Link>
          ))}

        </div>

      </div>

    </section>
  );
}
