
import {
  Award,
  Truck,
  ShieldCheck,
  RefreshCw,
  ArrowUpRight,
} from "lucide-react";

const benefits = [
  {
    icon: Award,
    title: "Premium Quality",
    description:
      "We carefully select quality products to give you the best fashion experience.",
    number: "01",
  },
  {
    icon: Truck,
    title: "Free Shipping",
    description:
      "Enjoy free delivery on all orders above Rs. 5,000 across Pakistan.",
    number: "02",
  },
  {
    icon: ShieldCheck,
    title: "Secure Payment",
    description:
      "Your payments and personal information are protected with secure checkout.",
    number: "03",
  },
  {
    icon: RefreshCw,
    title: "Easy Returns",
    description:
      "Shop with confidence with our simple and hassle-free return process.",
    number: "04",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="relative bg-[#F3F6FA] py-24 px-5 sm:px-6 lg:px-12 overflow-hidden">

      {/* Background Decoration */}
      <div className="absolute -top-32 -left-32 w-80 h-80 rounded-full bg-[#243E63]/5 blur-3xl" />
      <div className="absolute -bottom-32 -right-32 w-80 h-80 rounded-full bg-[#243E63]/5 blur-3xl" />

      <div className="relative z-10 max-w-7xl mx-auto">

        {/* Section Heading */}
        <div className="text-center mb-16">

          <p className="text-[11px] tracking-[4px] font-bold text-[#243E63] mb-4">
            THE JAMAL EXPERIENCE
          </p>

          <h2 className="text-3xl md:text-5xl font-sans font-bold tracking-tight text-[#17263A]">
            Why Choose Us
          </h2>

          <div className="w-16 h-[2px] bg-[#243E63] mx-auto mt-5 mb-5" />

          <p className="text-sm text-[#718096] mt-5 max-w-xl mx-auto leading-7">
            We believe shopping should be simple, enjoyable, and special.
            Discover what makes Jamal Store different.
          </p>

        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

          {benefits.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="group relative min-h-[300px] p-8 text-center bg-white/65 backdrop-blur-md border border-[#243E63]/10 rounded-xl overflow-hidden transition-all duration-500 hover:-translate-y-3 hover:bg-[#243E63]/90 hover:border-[#243E63] hover:shadow-[0_20px_45px_rgba(36,62,99,0.20)]"
              >

                {/* Transparent Hover Decoration */}
                <div className="absolute -top-16 -right-16 w-40 h-40 rounded-full bg-white/10 opacity-0 group-hover:opacity-100 transition-all duration-700 group-hover:scale-150" />

                {/* Card Number */}
                <span className="absolute top-5 right-6 text-xs font-bold tracking-widest text-[#243E63]/25 group-hover:text-white/40 transition-colors duration-500">
                  {item.number}
                </span>

                {/* Icon */}
                <div className="relative w-16 h-16 mx-auto mb-7 flex items-center justify-center rounded-2xl bg-[#DCE6F2] text-[#243E63] transition-all duration-500 group-hover:bg-white/15 group-hover:text-white group-hover:rotate-6 group-hover:scale-110">
                  <Icon size={29} strokeWidth={1.7} />
                </div>

                {/* Title */}
                <h3 className="relative text-lg font-sans font-bold text-[#17263A] mb-4 transition-colors duration-500 group-hover:text-white">
                  {item.title}
                </h3>

                {/* Description */}
                <p className="relative text-sm text-[#718096] leading-7 transition-colors duration-500 group-hover:text-white/80">
                  {item.description}
                </p>

                {/* Bottom Accent */}
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-white rounded-full group-hover:w-1/2 transition-all duration-500" />

                {/* Hover Arrow */}
                <ArrowUpRight
                  size={19}
                  className="absolute top-5 left-5 text-white opacity-0 -translate-x-2 translate-y-2 group-hover:opacity-100 group-hover:translate-x-0 group-hover:translate-y-0 transition-all duration-500"
                />

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
