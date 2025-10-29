"use client";
import dynamic from "next/dynamic";
import { useEffect } from "react";

const CursorTrail = dynamic(() => import("@/components/CursorTrail"), { ssr: false });
const Navbar = dynamic(() => import("@/components/Navbar"), { ssr: true });
const Hero = dynamic(() => import("@/components/Hero"), { ssr: true });
const Brands = dynamic(() => import("@/components/BrandsMarquee"), { ssr: true });
const Testimonials = dynamic(() => import("@/components/TestimonialsMarquee"), { ssr: true });
const Showcase = dynamic(() => import("@/components/ParallaxShowcase"), { ssr: false });
const Services = dynamic(() => import("@/components/ServicesGrid"), { ssr: true });
const Footer = dynamic(() => import("@/components/SiteFooter"), { ssr: true });
const Chatbot = dynamic(() => import("@/components/ChatbotWidget"), { ssr: false });

export default function Home() {
  useEffect(() => {
    // Reveal on scroll
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("show");
        });
      },
      { threshold: 0.2 }
    );
    const revealEls = document.querySelectorAll(".reveal");
    revealEls.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen">
      <CursorTrail />
      <Navbar />
      <section className="reveal"><Hero /></section>
      <section className="reveal"><Brands /></section>
      <section className="reveal"><Testimonials /></section>
      <section className="reveal"><Showcase /></section>
      <section className="reveal"><Services /></section>
      <Footer />
      <Chatbot />
    </main>
  );
}
