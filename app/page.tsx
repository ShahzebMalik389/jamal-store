
import Link from "next/link";
import Categories from "../Src/components/Categories";
import SaleBanner from "../Src/components/SaleBanner";
import WhyChooseUs from "../Src/components/WhyChooseUS";

export default function Home() {
  return (
    <main className="bg-[#F3F6FA]">

      {/* FULL WIDTH HERO */}
      <section className="relative flex min-h-[650px] items-center overflow-hidden bg-[#EAF0F6] lg:min-h-[740px]">

        {/* Background Photo */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://plus.unsplash.com/premium_photo-1683121817275-85d1dcf9e4c4?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D')",
          }}
        />

        {/* Transparent White Overlay */}
        <div className="absolute inset-0 bg-black/10" />

        {/* Soft Gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/60 via-white/35 to-white/5" />

        {/* Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-24 lg:px-16">
          <div className="max-w-2xl">

            <div className="mb-7 flex items-center gap-3">
              <span className="h-px w-10 bg-[#243E63]" />
              <p className="text-xs font-semibold uppercase tracking-[5px] text-[#243E63]">
                Jamal Fashion House
              </p>
            </div>

            <h1 className="mb-7 font-serif text-5xl font-medium leading-[1.12] tracking-tight text-[#17263A] md:text-7xl lg:text-8xl">
              Discover Your
              <br />
              Own
              <br />
              <span className="italic text-[#49698F]">
                Elegance.
              </span>
            </h1>

            <p className="mb-9 max-w-md text-sm leading-8 text-[#52647A] md:text-base">
              Discover premium fashion, timeless designs and
              exceptional styles made for your everyday confidence.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/products"
                className="bg-[#243E63] px-8 py-4 text-[11px] font-bold tracking-[2px] text-white shadow-lg transition hover:bg-[#17263A]"
              >
                SHOP COLLECTION →
              </Link>

              <Link
                href="/products"
                className="border border-[#243E63]/60 bg-white/40 px-8 py-4 text-[11px] font-semibold tracking-[2px] text-[#243E63] backdrop-blur-sm transition hover:bg-[#243E63] hover:text-white"
              >
                EXPLORE MORE
              </Link>
            </div>

         

          </div>
        </div>

        <div className="absolute bottom-7 right-8 hidden text-[9px] font-semibold tracking-[3px] text-[#243E63]/70 md:block">
          JAMAL FASHION HOUSE
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="bg-[#F3F6FA] py-4">
        <Categories />
      </section>

      {/* SALE BANNER */}
      <section className="bg-[#F3F6FA] py-4">
        <SaleBanner />
      </section>

      {/* WHY CHOOSE US */}
      <section className="bg-white py-4">
        <WhyChooseUs />
      </section>

    </main>
  );
}
