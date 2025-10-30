"use client";
import { useState, useRef, useEffect } from "react";

export default function ServicesGrid() {
  const [hoveredItem, setHoveredItem] = useState<number | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const items = [
    {
      title: "Social Media Management",
      desc: "End-to-end planning, scheduling, and daily engagement across Instagram, Facebook, LinkedIn, and more.",
      bullets: ["Strategic content calendars", "Daily engagement & community", "Trend-driven posts", "Optimization for reach"],
      hue: "from-[var(--beige-200)]/80 to-[var(--beige-400)]/80",
      borderHue: "border-[var(--brown-700)]/20",
      accentHue: "bg-[var(--brown-700)]",
    },
    {
      title: "Content Creation",
      desc: "Distinctive visuals, short-form video, and copy that turns views into conversations.",
      bullets: ["Branded graphics", "Short-form video & reels", "Conversion-focused copy", "Cohesive brand aesthetics"],
      hue: "from-[var(--beige-200)]/80 to-[var(--beige-300)]/80",
      borderHue: "border-[var(--brown-600)]/20",
      accentHue: "bg-[var(--brown-600)]",
    },
    {
      title: "Paid Advertising",
      desc: "Targeted campaigns across Meta, LinkedIn, and Google tuned for ROI with rigorous testing.",
      bullets: ["Precise audience targeting", "A/B testing creatives", "Continuous optimization", "Transparent performance reports"],
      hue: "from-[var(--beige-300)]/80 to-[var(--beige-400)]/80",
      borderHue: "border-[var(--brown-700)]/20",
      accentHue: "bg-[var(--brown-700)]",
    },
    {
      title: "Brand Strategy & Consultation",
      desc: "Audits, positioning, and frameworks that build long-term credibility and growth.",
      bullets: ["Tailored strategies", "Competitor benchmarking", "Distinct brand voice", "Guided consultation"],
      hue: "from-[var(--beige-200)]/80 to-[var(--beige-300)]/80",
      borderHue: "border-[var(--brown-600)]/20",
      accentHue: "bg-[var(--brown-600)]",
    },
    {
      title: "Influencer Marketing",
      desc: "Authentic partnerships — from micro-creators to large-scale collaborations that feel real.",
      bullets: ["Curated partnerships", "Campaign planning & execution", "Performance tracking", "Scalable to budgets"],
      hue: "from-[var(--beige-200)]/80 to-[var(--beige-400)]/80",
      borderHue: "border-[var(--brown-700)]/20",
      accentHue: "bg-[var(--brown-700)]",
    },
    {
      title: "Analytics & Reporting",
      desc: "Clarity on what works. Insightful dashboards and recommendations that guide next moves.",
      bullets: ["Monthly & quarterly dashboards", "Audience behavior insights", "Campaign effectiveness", "Data-backed next steps"],
      hue: "from-[var(--beige-200)]/80 to-[var(--beige-300)]/80",
      borderHue: "border-[var(--brown-600)]/20",
      accentHue: "bg-[var(--brown-600)]",
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.8) {
            setIsVisible(true);
          }
        });
      },
      {
        threshold: 0.8, // Trigger when 40% of the section is visible
        rootMargin: "0px 0px 40% 0px", // Start animation slightly before it's fully in view
      }
    );

    const currentSection = sectionRef.current;
    if (currentSection) {
      observer.observe(currentSection);
    }

    return () => {
      if (currentSection) {
        observer.unobserve(currentSection);
      }
    };
  }, []);

  return (
    <section ref={sectionRef} id="services" className="py-16 md:py-20 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-[var(--brown-500)]/10 to-[var(--brown-600)]/10 rounded-full blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96  rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative">
        <div className={`text-center mb-12 transition-all duration-700 transform ${
          isVisible 
            ? 'opacity-100 translate-y-0' 
            : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl lg:text-4xl font-light text-[var(--text-primary)] mb-4 tracking-wide drop-shadow-sm ">
            Services we Offer
          </h2>
          <p className="text-lg text-[var(--text-secondary)] max-w-3xl mx-auto leading-relaxed pt-5">
            At SocialSync, we don&apos;t just manage your social media — we help your brand create meaningful connections, grow its digital presence, and convert engagement into real results.
          </p>
        </div>

        {/* Uniform Bento Box Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, index) => (
            <div
              key={item.title}
              className={`group relative overflow-hidden rounded-2xl border ${item.borderHue} bg-gradient-to-br ${item.hue} backdrop-blur-sm transition-all duration-700 hover:scale-[1.02] cursor-pointer h-[280px] transform ${
                isVisible 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-8'
              }`}
              style={{
                transitionDelay: isVisible ? `${index * 0.1}s` : '0s',
              }}
              onMouseEnter={() => setHoveredItem(index)}
              onMouseLeave={() => setHoveredItem(null)}
            >
              {/* Background with enhanced hover effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${item.hue} transition-all duration-500 ${hoveredItem === index ? 'opacity-100 brightness-110' : 'opacity-100'}`}></div>
              
              {/* Glow effect on hover */}
              <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${hoveredItem === index ? 'shadow-2xl shadow-[var(--brown-500)]/25' : 'shadow-none'}`}></div>
              
              {/* Hover highlight border */}
              <div className={`absolute inset-0 rounded-2xl transition-all duration-500 ${hoveredItem === index ? 'ring-2 ring-[var(--brown-500)]/40' : 'ring-0'}`}></div>
              
              {/* Subtle decorative elements */}
              <div className="absolute inset-0 overflow-hidden">
                <div className={`absolute top-4 right-4 w-2 h-2 ${item.accentHue} rounded-full opacity-40 transition-all duration-700 ${hoveredItem === index ? 'scale-150 animate-pulse' : 'scale-100'}`}></div>
                <div className={`absolute bottom-4 left-4 w-1.5 h-1.5 ${item.accentHue} rounded-full opacity-30 transition-all duration-700 delay-100 ${hoveredItem === index ? 'scale-200' : 'scale-100'}`}></div>
              </div>

              {/* Content */}
              <div className="relative z-10 p-6 h-full flex flex-col">
                {/* Title */}
                <h3 className={`text-xl font-semibold mb-3 transition-all duration-500 ${hoveredItem === index ? 'text-[var(--brown-800)] drop-shadow-sm' : 'text-[var(--text-primary)]'}`}>
                  {item.title}
                </h3>

                {/* Description */}
                <p className={`mb-4 flex-grow text-sm leading-relaxed transition-all duration-500 ${hoveredItem === index ? 'text-[var(--text-primary)] drop-shadow-sm' : 'text-[var(--text-secondary)]'}`}>
                  {item.desc}
                </p>

                {/* Bullets */}
                <ul className="space-y-1.5">
                  {item.bullets.slice(0, 3).map((bullet, bulletIndex) => (
                    <li key={bullet} className="flex items-start gap-2.5 transition-all duration-500" style={{ transitionDelay: `${bulletIndex * 0.05}s` }}>
                      <span className={`mt-1 h-1.5 w-1.5 rounded-full ${item.accentHue} flex-shrink-0 transition-all duration-500 ${hoveredItem === index ? 'scale-125 animate-pulse' : 'scale-100'}`} />
                      <span className={`text-xs transition-all duration-500 ${hoveredItem === index ? 'text-[var(--text-primary)] drop-shadow-sm' : 'text-[var(--text-secondary)]'}`}>
                        {bullet}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Subtle shine effect */}
                <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent transform -skew-x-12 transition-all duration-1000 ${hoveredItem === index ? 'translate-x-full' : '-translate-x-full'}`}></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}