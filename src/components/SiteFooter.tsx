"use client";
import Link from "next/link";
import { useState } from "react";

export default function SiteFooter() {
  const [isFormHovered, setIsFormHovered] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<null | { type: "success" | "error"; text: string }>(null);
  const [isSending, setIsSending] = useState(false);

  return (
    <footer id="contact" className="border-t border-black/10 bg-white/60 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-6 py-14 md:py-20 grid md:grid-cols-2 gap-10 md:gap-16 items-start">
        <div className="space-y-6">
          <h3 className="text-heading text-[var(--text-primary) ] gradient-word">Let&apos;s build your social advantage</h3>
          <p className="text-body text-lg">Tell us about your brand. We&apos;ll reply within 24 hours.</p>
          <div className="flex gap-6 items-center">
            <a href="https://www.instagram.com/_thesocialsync?igsh=ZmNtdmhqdWUxZ2ho" target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-sm font-medium hover:text-[var(--accent)] transition-colors text-[var(--text-secondary)]">
              <svg className="w-5 h-5 fill-[var(--accent)] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
              </svg>
              Instagram
            </a>
            <a href="https://facebook.com" target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-sm font-medium hover:text-[var(--accent)] transition-colors text-[var(--text-secondary)]">
              <svg className="w-5 h-5 fill-[var(--accent)] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
              </svg>
              Facebook
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="group flex items-center gap-2 text-sm font-medium hover:text-[var(--accent)] transition-colors text-[var(--text-secondary)]">
              <svg className="w-5 h-5 fill-[var(--accent)] group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              LinkedIn
            </a>
          </div>
        </div>
        <form 
          className={`group relative overflow-hidden rounded-3xl p-8 pb-8 backdrop-blur-sm transition-all duration-500 space-y-0 ${
            isFormHovered 
              ? 'shadow-2xl shadow-[var(--brown-500)]/25 ring-2 ring-[var(--brown-500)]/40 scale-[1.02]' 
              : 'shadow-[0_40px_100px_-30px_rgba(20,16,12,.25)] ring-1 ring-black/10'
          }`}
          onMouseEnter={() => setIsFormHovered(true)}
          onMouseLeave={() => setIsFormHovered(false)}
          onSubmit={async (e) => {
            e.preventDefault();
            setStatus(null);
            setIsSending(true);
            try {
              const res = await fetch("/api/contact", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, message }),
              });
              const data = await res.json();
              if (!res.ok) throw new Error(data?.error || "Failed to send");
              setStatus({ type: "success", text: "Message sent, we will reply shortly." });
              setName("");
              setEmail("");
              setMessage("");
            } catch (err: unknown) {
              const error = err instanceof Error ? err : new Error("Something went wrong");
              setStatus({ type: "error", text: error.message || "Something went wrong." });
            } finally {
              setIsSending(false);
            }
          }}
        >
          {/* Background gradient with hover effect */}
          <div className={`absolute inset-0 bg-gradient-to-br from-[var(--beige-50)] to-[var(--beige-100)] rounded-3xl transition-all duration-500 ${
            isFormHovered ? 'opacity-100 brightness-110' : 'opacity-100'
          }`}></div>
          
          {/* Glow effect on hover */}
          <div className={`absolute inset-0 rounded-3xl transition-all duration-500 ${
            isFormHovered ? 'shadow-2xl shadow-[var(--brown-500)]/25' : 'shadow-none'
          }`}></div>
          
          {/* Subtle decorative elements */}
          <div className="absolute inset-0 overflow-hidden">
            <div className={`absolute top-4 right-4 w-2 h-2 bg-[var(--brown-500)] rounded-full opacity-40 transition-all duration-700 ${
              isFormHovered ? 'scale-150 animate-pulse' : 'scale-100'
            }`}></div>
            <div className={`absolute top-4 bottom-4 left-4 w-1.5 h-1.5 bg-[var(--brown-500)] rounded-full opacity-30 transition-all duration-700 delay-100 ${
              isFormHovered ? 'scale-200' : 'scale-100'
            }`}></div>
          </div>

          {/* Subtle shine effect */}
          <div className={`absolute inset-0 bg-gradient-to-r from-transparent via-beige-100/15 to-transparent transform -skew-x-12 transition-all duration-1000 ${
            isFormHovered ? 'translate-x-full' : '-translate-x-full'
          }`}></div>
          {/* Form Content */}
          <div className="relative z-10 space-y-0">
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">Name</label>
              <input 
                className="w-full rounded-xl border border-black/15 px-4 py-3 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                name="name"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">Email</label>
              <input 
                type="email" 
                className="w-full rounded-xl border border-black/15 px-4 py-3 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                name="email"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-2 text-[var(--text-primary)]">Message</label>
              <textarea 
                rows={4} 
                className="w-full rounded-xl border border-black/15 px-4 py-3 bg-white/90 focus:outline-none focus:ring-2 focus:ring-[var(--accent)] transition-all resize-none" 
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                name="message"
                required
              />
            </div>
            <button type="submit" className="btn-primary w-full" disabled={isSending}>
              {isSending ? "Sending..." : "Send Message"}
            </button>
            {status && (
              <p className={`text-sm mt-2 ${status.type === 'success' ? 'text-green-600' : 'text-red-600'}`}>
                {status.text}
              </p>
            )}
            <p className="text-caption ">By submitting, you agree to our <Link className="underline hover:text-[var(--accent)] transition-colors" href="/terms">Terms & Conditions</Link>.</p>
          </div>
        </form>
      </div>
      <div className="bg-[var(--brown-700)] text-[var(--beige-50)] text-center py-6 mt-8">
        <p className="text-sm font-medium">© {new Date().getFullYear()} SocialSync. All rights reserved.</p>
      </div>
    </footer>
  );
}

