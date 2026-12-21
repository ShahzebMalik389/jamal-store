
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function SaleBanner() {
  return (
    <section className="px-5 sm:px-6 lg:px-12 py-16 bg-white">

      <div className="relative max-w-7xl mx-auto overflow-hidden bg-[#243E63] text-white rounded-sm shadow-lg">

        {/* Background Decoration */}
        <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border border-white/10" />
        <div className="absolute -right-10 -top-20 w-72 h-72 rounded-full border border-white/10" />
        <div className="absolute -right-5 -bottom-40 w-80 h-80 rounded-full bg-white/5" />

        {/* Content */}
        <div className="relative z-10 px-8 py-20 md:px-16 md:py-24">

          <p className="text-[#DCE6F2] text-[11px] md:text-xs tracking-[4px] font-semibold mb-6">
            LIMITED TIME OFFER
          </p>

          <h2 className="text-4xl md:text-6xl lg:text-7xl font-sans font-bold tracking-tight leading-[1.1] max-w-2xl">
            Elevate Your Style.
            <span className="block text-[#DCE6F2] mt-2">
              Save Up To 40%
            </span>
          </h2>

          <p className="text-white/75 text-sm md:text-base mt-7 max-w-md leading-7">
            Discover your favorite fashion pieces at exclusive prices.
            Don&apos;t miss this opportunity to upgrade your wardrobe.
          </p>

          <Link
            href="/products"
            className="inline-flex items-center gap-3 mt-10 bg-white text-[#243E63] px-8 py-4 text-[11px] tracking-[2px] font-bold hover:bg-[#DCE6F2] transition duration-300 group"
          >
            SHOP THE SALE
            <ArrowRight
              size={17}
              className="group-hover:translate-x-1 transition-transform"
            />
          </Link>

        </div>

        {/* Sale Decoration */}
        <div className="absolute right-10 bottom-8 hidden md:block">
          <p className="text-white/10 text-8xl lg:text-9xl font-sans font-extrabold tracking-tighter">
            SALE
          </p>
        </div>

      </div>
    </section>
  );
}
