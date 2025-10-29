"use client";
import Link from "next/link";
import { Instagram, Facebook, Linkedin, MessageSquare } from "lucide-react";

type IconProps = { size?: number; className?: string };

function WhatsAppIcon({ size = 20, className }: IconProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.52 3.484a11.89 11.89 0 0 0-17.1 0C1.24 5.664.5 8.392.5 11.18c0 2.09.55 4.142 1.59 5.94L.5 23.5l6.55-1.713a12 12 0 0 0 5.87 1.49h.01c2.79 0 5.52-.743 7.7-2.923a11.89 11.89 0 0 0 0-17.1zm-8.84 18.13h-.01a9.9 9.9 0 0 1-5.05-1.38l-.36-.21-3.89 1.02 1.04-3.79-.23-.39a9.93 9.93 0 0 1 1.5-12.45 9.97 9.97 0 0 1 14.1 0c1.88 1.88 2.92 4.38 2.92 7.03s-1.04 5.15-2.92 7.03a9.92 9.92 0 0 1-7.01 2.94zm5.46-7.47c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.88-.79-1.48-1.77-1.65-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.62-.92-2.22-.24-.58-.5-.5-.67-.5h-.57c-.2 0-.52.07-.8.37-.27.3-1.05 1.02-1.05 2.48 0 1.46 1.08 2.87 1.23 3.07.15.2 2.13 3.25 5.17 4.55.72.31 1.28.5 1.72.64.72.23 1.38.2 1.9.12.58-.09 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35z"/>
    </svg>
  );
}

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md supports-[backdrop-filter]:bg-[var(--brown-700)]/90 bg-[var(--brown-700)]/80 border-b border-black/20">
      <div className="max-w-7xl mx-auto px-4 md:px-6 h-20 flex items-center justify-between">
        <Link href="/" className="font-semibold tracking-tight text-xl text-[var(--beige-50)]">
          TheSocialSync
        </Link>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="#services" className="hover:text-[var(--beige-200)] transition-colors text-[var(--beige-100)]">Services</Link>
          <Link href="#blog" className="hover:text-[var(--beige-200)] transition-colors text-[var(--beige-100)]">Blog</Link>
          <Link href="#about" className="hover:text-[var(--beige-200)] transition-colors text-[var(--beige-100)]">About</Link>
          <Link href="#testimonials" className="hover:text-[var(--beige-200)] transition-colors text-[var(--beige-100)]">Testimonials</Link>
          <Link href="#contact" className="hover:text-[var(--beige-200)] transition-colors flex items-center gap-2 text-[var(--beige-100)]">
            <MessageSquare size={16} /> Contact
          </Link>
        </nav>
        <div className="flex items-center gap-3 md:gap-4">
          <a href="https://www.instagram.com/_thesocialsync?igsh=ZmNtdmhqdWUxZ2ho" target="_blank" rel="noreferrer" className="hover:text-[var(--beige-200)] transition-colors text-[var(--beige-100)]">
            <Instagram size={20} />
          </a>
			<a href="https://wa.me/919873026327" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="hover:text-[var(--beige-200)] transition-colors text-[var(--beige-100)]">
				<WhatsAppIcon size={20} />
			</a>
          <a href="https://facebook.com" target="_blank" rel="noreferrer" className="hover:text-[var(--beige-200)] transition-colors text-[var(--beige-100)]">
            <Facebook size={20} />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-[var(--beige-200)] transition-colors text-[var(--beige-100)]">
            <Linkedin size={20} />
          </a>
        </div>
      </div>
    </header>
  );
}

