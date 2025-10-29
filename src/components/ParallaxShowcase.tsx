"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

// Local portfolio images (bundled via Next static imports)
import port1 from "../../port1.jpg";
import port2 from "../../port2.jpg";
import port3 from "../../port5.jpg";
import port4 from "../../port4.jpg";
import port5 from "../../port3.jpg";


const portfolioImages = [port1, port2, port3, port4, port5, port1];
const labels = ["Insight.", "Identity.", "Impact.", "Creative.", "Cohesive.", "Custom." ];

export default function ParallaxShowcase() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);

  // Create groups of 3 images
  const imageGroups = [];
  for (let i = 0; i < portfolioImages.length; i += 3) {
    imageGroups.push(portfolioImages.slice(i, i + 3));
  }

  // Auto-play functionality
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % imageGroups.length);
    }, 5000); // Increased to 5 seconds to give time to appreciate 3 images

    return () => clearInterval(interval);
  }, [isAutoPlaying, imageGroups.length]);

  // Intersection Observer for entrance animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.3 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoPlaying(false);
    // Resume auto-play after 10 seconds
    setTimeout(() => setIsAutoPlaying(true), 4000);
  };

  const nextSlide = () => {
    goToSlide((currentSlide + 1) % imageGroups.length);
  };

  const prevSlide = () => {
    goToSlide((currentSlide - 1 + imageGroups.length) % imageGroups.length);
  };

  return (
    <section 
      ref={containerRef} 
      className={`relative w-full py-20 bg-amber-950 transition-all duration-1000 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-16'
      }`}
      id="showcase"
    >
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-amber-800/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-amber-700/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-semibold gradient-word mb-4 md:mb-6 tracking-wide ">
            Our diverse portfolio that ensures your brand always stands out.
          </h2>
        </div>

        {/* Slider Container */}
        <div 
          ref={sliderRef}
          className="relative h-[55vh] md:h-[70vh] w-full flex items-center justify-center mb-12 md:mb-16"
        >
        {imageGroups.map((group, groupIndex) => (
          <div
            key={`slide-group-${groupIndex}`}
            className={`slide absolute inset-0 flex items-center justify-center transition-all duration-700 ease-out ${
              groupIndex === currentSlide 
                ? 'opacity-100 scale-100 translate-y-0' 
                : 'opacity-0 scale-90 translate-y-8'
            }`}
          >
            <div className="flex items-center justify-center gap-8 lg:gap-12 max-w-7xl mx-auto px-4">
              {group.map((img, imgIndex) => {
                const globalIndex = groupIndex * 3 + imgIndex;
                return (
                  <div
                    key={`image-${globalIndex}`}
                    className={`ps-piece flex-shrink-0 relative transition-all duration-1000 ${
                      groupIndex === currentSlide ? 
                        (imgIndex === 0 ? 'animate-float-left' : 
                         imgIndex === 1 ? 'animate-float-center' : 'animate-float-right') : ''
                    }`}
                    style={{
                      animationDelay: `${imgIndex * 0.3}s`,
                      transform: `translateY(${groupIndex === currentSlide ? 0 : 20}px)`,
                    }}
                  >
                    <div className="inner relative">
                      <Image
                        src={img}
                        alt={`Portfolio item ${globalIndex + 1}`}
                        className={`ps-img h-[38vh] md:h-[60vh] w-auto object-contain select-none transition-all duration-1000 ${
                          groupIndex === currentSlide 
                            ? 'scale-100 opacity-100 rotate-0 blur-0' 
                            : 'scale-90 opacity-0 blur-md'
                        }`}
                        style={{
                          transform: `rotate(${groupIndex === currentSlide ? (imgIndex % 2 === 0 ? -5 : 5) : (imgIndex % 2 === 0 ? -15 : 15)}deg)`,
                          transitionDelay: `${imgIndex * 0.3}s`,
                        }}
                        placeholder="blur"
                        sizes="(min-width: 1024px) 30vw, 90vw"
                        priority={globalIndex < 3}
                      />
                      <div 
                        className={`caption absolute -bottom-10 md:-bottom-16 left-0 right-0 text-center transition-all duration-800 ${
                          groupIndex === currentSlide 
                            ? 'opacity-100 translate-y-0 scale-100' 
                            : 'opacity-0 translate-y-8 scale-110'
                        }`}
                        style={{
                          transitionDelay: `${(imgIndex * 0.3) + 0.2}s`,
                        }}
                      >
                        <h1 className="text-white text-2xl md:text-4xl font-light tracking-wide font-newsreader">
                          {labels[globalIndex]}
                        </h1>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="text-center">
          <a 
            href="#blogs" 
            className="inline-flex items-center justify-center rounded-sm px-6 py-3 bg-[var(--accent)] text-white hover:bg-[var(--accent-2)] transition-colors scale-105 text-sm hover:text-semibold hover:scale-110 tracking-wide shadow-[0_10px_30px_-10px_rgba(138,106,74,.55)]"
          >
            Explore our Blogs
          </a>
        </div>
      </div>
    </section>
  );
}