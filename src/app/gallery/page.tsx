import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";

const galleryImages = [
  "g1.JPG", "g2.JPG", "g3.JPG", "g4.JPG", "g5.JPG", "g6.JPG", "g7.JPG", "g8.JPG",
  "g9.JPG", "g10.JPG", "g11.JPG", "g12.JPG", "g13.JPG", "g14.JPG", "g15.JPG",
  "g16.JPG", "g17.JPG", "g18.JPG", "g19.JPG", "g20.JPG", "g21.JPG", "g22.JPG",
  "g23.JPG", "g24.JPG", "g26.JPG", "g27.JPG"
];

export default function GalleryPage() {
  return (
    <main className="main min-h-screen bg-white text-[#193335]" id="top">
      {/* Navigation */}
      <nav className="navbar navbar-raven navbar-expand-lg navbar-light bg-white font-weight-semi-bold text-base py-lg-0 sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:py-0">
          <div className="flex items-center">
            <Link className="navbar-brand-top" href="/">
              <img className="pt-2 h-14 w-auto" src="/landing/img/CUS.png" alt="CUSucceed logo" width="220" />
            </Link>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            <Link href="/tpo-login" className="hidden sm:inline-block">
              <Button variant="outline" size="sm" className="border-[#006f73] text-[#006f73] hover:bg-[#006f73]/10 font-semibold">
                TPO Login
              </Button>
            </Link>
            <Link href="/admin-login" className="hidden sm:inline-block">
              <Button variant="outline" size="sm" className="border-[#006f73] text-[#006f73] hover:bg-[#006f73]/10 font-semibold">
                Admin Login
              </Button>
            </Link>
            <Link href="/">
              <Button size="sm" className="bg-[#006f73] text-white hover:bg-[#14574f] font-semibold">
                Home
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Gallery Header */}
      <section className="py-16 bg-gradient-to-br from-[#f4fbfb] via-white to-[#e2f5ee] text-center">
        <div className="container mx-auto max-w-4xl px-5">
          <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73] px-4 py-1.5 text-sm font-normal mb-3">Our Moments</Badge>
          <h1 className="text-4xl sm:text-5xl font-bold text-[#006f73]">CUSucceed Gallery</h1>
          <p className="mt-4 text-slate-600 text-lg leading-relaxed">
            Glimpses of our impactful training sessions, workshops, corporate events, and student achievements across India.
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto max-w-7xl px-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {galleryImages.map((img, idx) => (
              <div key={img} className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl group">
                <div className="overflow-hidden bg-slate-100 aspect-[4/3]">
                  <img
                    src={`/landing/img/gallery/${img}`}
                    alt={`CUSucceed Gallery Event ${idx + 1}`}
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500">
        <div className="container mx-auto max-w-7xl px-5 space-y-4">
          <img src="/landing/img/CUS.png" alt="CUSucceed" className="mx-auto h-10 w-auto mb-2" />
          <p>© {new Date().getFullYear()} CUSucceed. All rights reserved. Designed & Developed by Nexxera.</p>
          <div className="flex justify-center gap-6 font-medium text-slate-600">
            <Link href="/" className="hover:text-[#006f73]">Home</Link>
            <Link href="/signup" className="hover:text-[#006f73]">Student Signup</Link>
            <Link href="/tpo-login" className="hover:text-[#006f73]">TPO Login</Link>
            <Link href="/admin-login" className="hover:text-[#006f73]">Admin Login</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
