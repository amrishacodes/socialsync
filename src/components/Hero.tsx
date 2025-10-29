"use client";
import { useEffect, useRef } from "react";
import Typed from "typed.js";
import Image from "next/image";

export default function Hero() {
  const typedRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const strings = [
      "Turn your <span class=\"gradient-word\">content</span> into <span class=\"gradient-word\">conversations</span>.",
      "Plan, post, <span class=\"gradient-word\">grow</span>—all in one place.",
      "Post at the <span class=\"gradient-word\">right time</span>, every time.",
    ];
    const typed = new Typed(typedRef.current!, {
      strings,
      typeSpeed: 45,
      backSpeed: 30,
      backDelay: 1500,
      smartBackspace: true,
      loop: true,
      showCursor: false,
      cursorChar: "|",
      onStringTyped: () => {
        // Add smooth fade effect when transitioning
        const element = typedRef.current;
        if (element) {
          element.classList.add('show');
        }
      },
      onComplete: () => {
        // Handle completion with fade
        const element = typedRef.current;
        if (element) {
          element.classList.add('show');
        }
      }
    });
    return () => typed.destroy();
  }, []);

  return (
    <section className="min-h-[calc(100svh-80px)] md:h-screen flex items-center overflow-hidden pt-6 md:pt-0">
      <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-[60%_40%] gap-10 md:gap-16 items-center">
        {/* Left side - Text content (65%) */}
        <div className="space-y-8">
          <div className="space-y-4 min-h-[200px] flex flex-col justify-center">
            <div className="typing-container">
              <h1 className="text-display text-[var(--text-primary)] min-h-[120px] flex items-center">
                <span ref={typedRef} className="block typed-fade" />
              </h1>
            </div>
            
           </div>
           <p className="text-body text-lg font-semibold max-w-lg leading-tight subheading-entrance">
              Your brand deserves a smarter social strategy.
            </p>
          
            <div className="flex gap-3 md:gap-4">
              <a href="#services" className="inline-flex items-center justify-center rounded-sm px-5 py-3 bg-[var(--accent)] text-white hover:bg-[var(--accent-2)] transition-colors text-sm md:scale-105 hover:scale-110 tracking-wide shadow-[0_10px_30px_-10px_rgba(138,106,74,.55)]">
                Explore our Ecosystem
              </a>
            </div>
        </div>

        {/* Right side - Image (35%) */}
        <div className="relative h-[360px] sm:h-[420px] lg:h-[650px] flex items-center justify-center order-first lg:order-last">
          <div className="relative aspect-[4/5] w-full max-w-md">
            <Image
              src="/lady.png"
              alt="SocialSync - Professional social media management"
              fill
              className="object-cover rounded-3xl"
              priority
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 45vw, 40vw"
            />
            
            {/* Decorative floating bubbles with subtle expand/contract and movement animations */}
            <div className="absolute -top-4 -right-4 w-10 h-10 bg-[var(--accent)] rounded-full opacity-80 expand-contract-bubble-1 move-bubble-5" />
            <div className="absolute -bottom-6 -left-6 w-14 h-14 bg-[var(--accent-2)] rounded-full opacity-60 expand-contract-bubble-2 move-bubble-6" />
            <div className="absolute top-1/3 -left-8 w-8 h-8 bg-[var(--beige-400)] rounded-full opacity-70 expand-contract-bubble-3 move-bubble-7" />
            <div className="absolute top-2/3 -right-10 w-6 h-6 bg-[var(--accent)] rounded-full opacity-75 expand-contract-bubble-4 move-bubble-8" />
            <div className="absolute -top-10 left-1/4 w-7 h-7 bg-[var(--beige-300)] rounded-full opacity-65 expand-contract-bubble-5 move-bubble-9" />
          </div>
          
          {/* Floating text elements with expand/contract animations (hidden on small screens) */}
          <div className="hidden sm:block floating-text-1 absolute -top-[-8vh] -left-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300 cursor-pointer group expand-contract-text-1 move-bubble-1">
            <span className="group-hover:block hidden absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded whitespace-nowrap">
             
            </span>
            Creative Strategy
          </div>
          <div className="hidden sm:block floating-text-2 absolute top-[25vh] -right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300 cursor-pointer group expand-contract-text-2 move-bubble-2">
            <span className="group-hover:block hidden absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded whitespace-nowrap">
              
            </span>
            Brand Growth
          </div>
          <div className="hidden sm:block floating-text-3 absolute top-[60vh] -right-0 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300 cursor-pointer group expand-contract-text-3 move-bubble-3">
            <span className="group-hover:block hidden absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded whitespace-nowrap">
             
            </span>
            Rapid Growth
          </div>
          <div className="hidden sm:block floating-text-4 absolute top-[45vh] -left-8 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium hover:scale-110 transition-transform duration-300 cursor-pointer group expand-contract-text-4 move-bubble-4">
            <span className="group-hover:block hidden absolute -top-8 left-1/2 transform -translate-x-1/2 px-2 py-1 rounded whitespace-nowrap">
             
            </span>
            Customised Content
          </div>
        </div>
      </div>
    </section>
  );
}

