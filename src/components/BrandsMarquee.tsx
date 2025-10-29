"use client";
import Marquee from "react-fast-marquee";
import Image from "next/image";

const brands = [


  {
    name: "|                                                      Cafe Auberge                                                   |",
    logo: "/brand1.png",
    url: "https://www.instagram.com/cafeauberge.jaipur?igsh=MTZlYWEybGRrMGVqNA=="
  },

  {
    name: "|                                                      WearZing                                                       |",
    logo: "/brand2.png", 
    url: "https://wearzing.com/?srsltid=AfmBOoqMdDf_3xS9OndPzwaEQ-o7s71cw7P2VLAkU0iDrjwpQ5Hf0rei"
  },
  {
    name: "|                                                      Charmin                                                        |",
    logo: "/brand3.png",
    url: "https://www.charmin.in/"
  }
];

export default function BrandsMarquee() {
  return (
    <section className="py-20 md:py-28" id="brands">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-heading text-[var(--text-primary)] mb-12 text-center">Trusted by  <span className="gradient-word">10+ brands </span>we have scaled and amplified.</h2>
      </div>
      <Marquee speed={40} gradient={false} pauseOnHover={false} className="marquee">
        {brands.map((brand, index) => (
          <div key={brand.name} className="flex items-center gap-6 md:gap-12 mx-6 md:mx-16">
            <a 
              href={brand.url}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-3 md:px-10 md:py-4 rounded-full text-base md:text-xl hover:text-[var(--accent)] transition-all duration-300 hover:scale-105 brand-name"
            >
              {brand.name}
            </a>
            <div className="relative w-10 h-10 md:w-14 md:h-14 p-2 md:p-3 ">
              <Image
                src={brand.logo}
                alt={`${brand.name} logo`}
                fill
                className="object-contain"
                sizes="(max-width: 768px) 40px, 72px"
              />
            </div>
          </div>
        ))}
      </Marquee>
    </section>
  );
}

