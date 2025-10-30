"use client";
import Marquee from "react-fast-marquee";
import { useState } from "react";

const testimonials = [
  {
    name: "Ananya", role: "Founder, Cafe Auberge", text: "I am extremely happy with the results delivered by TheSocialSync. Their team at this social media agency, did a fantastic job in promoting my business. I would recommend their services to anyone looking to grow their online presence.",
  },
  {
    name: "Rohit", role: "CMO, WearZing", text: "I am beyond impressed with the exceptional service provided by TheSocialSync. They truly understand the power of social media marketing and have helped my business reach new heights. Their team's dedication and expertise are unmatched. Thank you for all your hard work!",
  },
  {
    name: "Meera", role: "Head of Brand, Charmin", text: "I am highly impressed with the services provided by TheSocialSync. They helped boost my online presence and engage with my audience effectively. Their team's expertise in social media marketing is truly commendable. I would recommend TheSocialSync to anyone looking to enhance their digital footprint.",
  },
  {
    name: "Arjun", role: "Founder, Cafe Hons", text: "I had a fantastic experience working with TheSocialSync. Their social media agency services are top-notch! Singh really helped boost my online presence with their expertise and creativity. I highly recommend TheSocialSync for anyone looking to up their social media game.",
  },
  {
    name: "Sara", role: "Marketing Lead, Charm&Crystal", text: "Working with TheSocialSync has been a game-changer for my business. Their photography team captures my brand's essence perfectly. The results have been outstanding, attracting new clients effortlessly. I highly recommend TheSocialSync to anyone looking to elevate their social media presence. Thank you for your expertise!",
  },
  {
    name: "Yash", role: "Director, S2 Jewellery", text: "I am extremely pleased with the services provided by TheSocialSync.Their social media expertise is unrivaled and their team is dedicated to helping businesses succeed online. I highly recommend TheSocialSync for anyone looking to boost their online presence.",
  },
];

export default function TestimonialsMarquee() {
  const [paused, setPaused] = useState(false);

  return (
    <section className="py-16 md:py-24" id="testimonials">
      <div className="max-w-7xl mx-auto px-6 mb-12">
        <h2 className="text-heading text-[var(--text-primary)] text-center">Trusted by  <span className="gradient-word">everyone </span>we have worked with.</h2>
      </div>
      <div className="relative overflow-hidden my-8">
        <Marquee speed={70} gradient={false} pauseOnHover={false} play={!paused} direction="right">
          {testimonials.map((t, i) => (
            <div
              key={i}
              onMouseEnter={() => setPaused(true)}
              onMouseLeave={() => setPaused(false)}
              className="mx-4 md:mx-10 w-[280px] md:w-[400px] min-h-[240px] md:h-[300px] p-5 md:p-6 my-4 rounded-3xl bg-white/70 backdrop-blur-sm border border-black/10 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:border-amber-600/50 flex flex-col justify-between"
            >
              <p className="text-body text-sm md:text-lg leading-relaxed">&ldquo;{t.text}&rdquo;</p>
              <div className="mt-4 text-caption font-medium text-amber-700">{t.name} — {t.role}</div>
            </div>
          ))}
        </Marquee>
        
        {/* Gradient overlays matching background color */}
        <div className="absolute my-4 top-0 left-0 w-30 h-full bg-gradient-to-r from-[var(--beige-50)] to-transparent pointer-events-none z-10"></div>
        <div className="absolute  my-4 top-0 right-0 w-30 h-full bg-gradient-to-l from-[var(--beige-50)] to-transparent pointer-events-none z-10"></div>
      </div>
    </section>
  );
}

