"use client";

import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";
import { useState, useEffect } from "react";

const services = [
  [
    "Campus Recruitment Training",
    "stud.png",
    "Campus recruitment training significantly boosts students' employability by equipping them with essential practical skills, comprehensive interview preparation, and invaluable industry insights, ensuring a seamless and confident transition from academic life to the professional world."
  ],
  [
    "Faculty Development Training",
    "facult.png",
    "Faculty development programs enrich educators by providing them with cutting-edge teaching methodologies, seamless technology integration, and continuous avenues for professional growth, ultimately elevating the overall academic quality and effectiveness of the institution."
  ],
  [
    "Corporate Training",
    "emplo.png",
    "Corporate training sharpens employees' skills, fostering a culture of adaptability and continuous improvement. It enhances productivity, aligns workforce capabilities with organizational objectives, and drives sustained success in a competitive business environment."
  ],
];

const clients = [
  "logo1.png", "logo2.jpg", "logo3.png", "logo4.jpg", "logo5.jpg",
  "logo6.jpg", "logo7.jpg", "logo8.jpg", "logo9.jpg", "logo10.png",
  "logo11.jpeg", "logo12.jpeg", "logo13.png"
];

const armedValues = [
  ["A", "Affordable"],
  ["R", "Result Oriented"],
  ["M", "More than 100%"],
  ["E", "Ethical"],
  ["D", "Dive Deep"],
];

export default function Home() {
  useEffect(() => {
    const cards = document.querySelectorAll('.mycard');
    const observer = new IntersectionObserver(entries => {
      let allVisible = false;
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          allVisible = true;
          observer.unobserve(entry.target);
        }
      });
      if (allVisible) {
        cards.forEach(card => {
          card.classList.add('visible');
        });
      }
    }, { threshold: 0 });

    cards.forEach(card => {
      observer.observe(card);
    });
  }, []);

  return (
    <main className="main" id="top">
      {/* Navigation */}
      <nav className="navbar navbar-raven navbar-expand-lg navbar-light bg-white font-weight-semi-bold text-base py-lg-0 sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="container mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:py-0">
          <div className="flex items-center">
            <a className="navbar-brand-top" href="#top">
              <img className="pt-2 h-14 w-auto" src="/landing/img/CUS.png" alt="CUSucceed logo" width="220" />
            </a>
          </div>
          <div className="hidden lg:flex items-center gap-8 font-semibold text-slate-700"></div>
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
            <Link href="/signup">
              <Button size="sm" className="bg-[#006f73] text-white hover:bg-[#14574f] font-semibold">
                Get Started
                <ArrowRight className="ml-1.5 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="py-16 lg:py-24 overflow-hidden bg-white" id="home">
        <div className="container mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="space-y-6">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#006f73] leading-tight">
                Top<span className="font-bold">Class </span>
              </h1>
              <h3 className="font-light text-slate-800 text-2xl sm:text-4xl">
                Training Company In<br />
                <span className="font-bold text-[#006f73]">India</span>
              </h3>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                At <span className="font-bold">CUSucceed</span>, we are dedicated to fostering growth and development in students and working professionals. Our mission is to equip individuals with the essential skills needed to excel in today&apos;s competitive job market.
              </p>
              <p className="text-slate-600 leading-relaxed text-base sm:text-lg">
                With over 12 years of experience in the industry, we have trained more than 120,000 individuals nationwide. We proudly associate with colleges and corporate organizations across India, ensuring that our training programs are accessible to students and professionals alike, helping them become industry-ready and achieve their career goals.
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Link href="#testimonial">
                  <Button className="bg-[#006f73] text-white hover:bg-[#14574f] px-6 py-3 font-semibold">
                    Testimonials
                  </Button>
                </Link>
                <a className="flex items-center gap-3 text-decoration-none group" href="https://www.youtube.com/watch?v=Eku4SjAyqJo" target="_blank" rel="noreferrer">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#6fbf58] text-white shadow-md transition group-hover:scale-105">
                    <Play className="h-5 w-5 fill-current ml-0.5" />
                  </div>
                  <span className="font-semibold text-[#006f73] group-hover:underline">Documentary</span>
                </a>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="absolute inset-0 rounded-full bg-[#6fbf58]/10 blur-3xl" />
              <video
                autoPlay
                muted
                loop
                playsInline
                className="relative mx-auto w-full max-w-md rounded-2xl shadow-xl"
                aria-label="CUSucceed introductory video"
              >
                <source src="/landing/img/cuslogo (2).mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-gradient-to-b from-[#f9fafe] to-white" id="services">
        <div className="container mx-auto max-w-7xl px-5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73] px-4 py-1.5 text-sm font-normal mb-3">Services</Badge>
            <h2 className="text-3xl sm:text-4xl font-light text-slate-800">
              What we provide at <br className="hidden sm:inline" />
              <strong className="text-[#006f73] font-bold">CUSucceed</strong>
            </h2>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {services.map(([title, image, desc]) => (
              <div key={title} className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:shadow-xl hover:-translate-y-1 flex flex-col justify-between">
                <div>
                  <div className="mb-6 overflow-hidden rounded-xl bg-[#f4fbfb] p-4 flex items-center justify-center h-48">
                    <img src={`/landing/img/bg-img/${image}`} alt={title} className="max-h-full max-w-full object-contain" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-3 text-center">
                    {title.split(' ')[0]} <span className="text-[#006f73]">{title.split(' ').slice(1).join(' ')}</span>
                  </h3>
                  <hr className="my-4 border-slate-100" />
                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {desc}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                  <a href="/landing/about.html">
                    <Button variant="outline" size="sm" className="border-[#006f73] text-[#006f73] hover:bg-[#006f73]/10 font-semibold">
                      See More
                    </Button>
                  </a>
                  <a href="https://www.youtube.com/watch?v=Eku4SjAyqJo" target="_blank" rel="noreferrer" className="flex items-center gap-2 text-xs font-semibold text-[#006f73] hover:underline">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6fbf58] text-white">
                      <ArrowRight className="h-3.5 w-3.5" />
                    </div>
                    Brochure
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 bg-gradient-to-b from-white to-[#f9fafe] border-y border-slate-100">
        <div className="container mx-auto max-w-7xl px-5 text-center">
          <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73] px-4 py-1.5 text-sm font-normal mb-3">Statistics</Badge>
          <h2 className="text-3xl sm:text-4xl font-light text-slate-800 mb-12">
            Our Numbers <strong className="text-[#006f73] font-bold">Speak</strong>
          </h2>

          <div className="grid gap-8 sm:grid-cols-3 max-w-5xl mx-auto">
            {[
              ["12", "Years in Industry", "years.png"],
              ["120000", "Trained Nationwide", "trained.png"],
              ["30000", "Trainees Placed", "placed.png"],
            ].map(([num, label, icon]) => (
              <div key={label} className="rounded-2xl bg-white p-8 shadow-sm border border-slate-200/60 text-center">
                <img src={`/landing/icons/${icon}`} alt="" className="mx-auto mb-4 h-14 w-14 object-contain" />
                <div className="text-4xl sm:text-5xl font-extrabold text-[#006f73] mb-2">
                  <span>{num}</span><span className="text-[#6fbf58]">+</span>
                </div>
                <p className="font-bold text-slate-700">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder Section */}
      <section className="py-24 bg-white overflow-hidden" id="founder">
        <div className="container mx-auto max-w-7xl px-5">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="relative mx-auto w-full max-w-lg">
              <video
                autoPlay
                muted
                controls
                loop
                playsInline
                className="w-full rounded-3xl shadow-2xl border-4 border-slate-100"
                aria-label="Founder Mr. Shrikant Sundergiri introduction"
              >
                <source src="/landing/video/SirVideo.mp4" type="video/mp4" />
                Your browser does not support the video tag.
              </video>
            </div>
            <div className="space-y-6">
              <h3 className="text-3xl sm:text-4xl font-bold text-[#006f73] leading-tight">
                Mr. Shrikant Sundergiri
              </h3>
              <p className="text-xl font-light text-slate-800">
                <b>Founder - CUSucceed</b>
              </p>
              <p className="text-sm font-semibold text-slate-500 italic">
                (Recognized with India Leadership Award by the prestigious Blindwink organization)
              </p>
              <div className="text-slate-600 space-y-4 leading-relaxed text-base">
                <p>
                  <span className="font-bold text-slate-800">Shrikant Sundergiri</span> is a Motivational speaker, life Coach, and Corporate Trainer. He has been working in this field for the last 12 years.
                </p>
                <p>
                  Trained and coached 50,000+ people across India to date. Delivered training for reputed corporate bodies like <b className="text-slate-800">NIKE, Mercedes, Barclays, Infosys, Wipro,</b> etc., and has also reached students in colleges for their life coaching. He has taken many CSR projects to encourage women and youth to come forward and pursue their goals because <i className="font-semibold text-[#006f73]">&quot;He believes if you decide something in life, you can surely achieve it.&quot;</i>
                </p>
                <p>
                  He has been featured in many news interviews and paper media. He was recently awarded as <i className="font-semibold text-[#006f73]">&quot;Best Motivational Speaker and Life Coach in Maharashtra&quot;</i> by Indian Leadership Awards, Bangalore.
                </p>
              </div>
              <div className="pt-2">
                <Link href="/landing/about.html">
                  <Button className="bg-[#006f73] text-white hover:bg-[#14574f] px-6 py-3 font-semibold">
                    Know More
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ARMED Section (Exact Mirror Layout with Offset Steps and Circular GIF Cards) */}
      <section className="py-24 bg-[#f4fbfb] relative overflow-hidden" id="armed">
        <div className="container mx-auto max-w-7xl px-5">
          <div className="row flex items-center justify-between">
            <div className="col-lg-7 col-md-12">
              <div className="text-left mb-8">
                <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73] px-4 py-1.5 text-sm font-normal mb-3">Why CUSucceed</Badge>
                <h2 className="text-3xl sm:text-4xl font-light text-slate-800">
                  Because we are <strong className="text-[#006f73] font-bold">Armed</strong>
                </h2>
              </div>
              <div className="mycards-container space-y-5">
                {armedValues.map(([letter, value], index) => (
                  <div
                    key={letter}
                    className="mycard transition-all duration-500 ease-in-out bg-white rounded-xl shadow-[inset_5px_5px_10px_#a9a9aa33,inset_-5px_-5px_10px_#ffffff7e] flex items-center h-[70px] relative pl-[140px]"
                    style={{
                      marginLeft: `${index * 80}px`,
                      maxWidth: '420px'
                    }}
                  >
                    <div className="absolute top-1/2 -left-[30px] -translate-y-1/2 w-[130px] h-[130px] rounded-full overflow-hidden bg-white shadow-[_-5px_-5px_8px_#ffffff7a,5px_5px_8px_#a9a9aa7a] z-10 p-1">
                      <img src={`/landing/img/logos/${letter}.gif`} alt={value} className="w-full h-full object-cover rounded-full" />
                    </div>
                    <div className="info px-5">
                      <span className="font-bold text-xl sm:text-2xl bg-gradient-to-r from-[#4bb781] to-[#094346] bg-clip-text text-transparent">{value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="col-lg-5 col-md-12 mt-10 lg:mt-0 flex justify-center">
              <img src="/landing/icons/armed.png" alt="CUSucceed ARMED values ninja" className="max-h-[550px] w-auto object-contain drop-shadow-2xl" />
            </div>
          </div>
        </div>
      </section>

      {/* Clients Section */}
      <section className="py-24 bg-white" id="clients">
        <div className="container mx-auto max-w-7xl px-5 text-center">
          <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73] px-4 py-1.5 text-sm font-normal mb-3">Our Network</Badge>
          <h2 className="text-3xl sm:text-4xl font-light text-slate-800 mb-12">
            Our <strong className="text-[#006f73] font-bold">Clients</strong>
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6 items-center">
            {clients.map((logo) => (
              <div key={logo} className="flex h-32 items-center justify-center rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm transition hover:border-[#006f73] hover:shadow-md">
                <img src={`/landing/img/logos/${logo}`} alt="Client logo" className="max-h-full max-w-full object-contain filter grayscale hover:grayscale-0 transition duration-300" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial & Contact Footer Section */}
      <section className="py-24 bg-gradient-to-b from-[#f4fbfb] to-white border-t border-slate-100" id="testimonial">
        <div className="container mx-auto max-w-7xl px-5">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73] px-4 py-1.5 text-sm font-normal mb-3">Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-light text-slate-800">
              Our clients are our biggest <strong className="text-[#006f73] font-bold">fans</strong>
            </h2>
          </div>

          <div className="max-w-4xl mx-auto rounded-3xl bg-white p-8 sm:p-12 shadow-lg border border-slate-200/80 relative mb-24">
            <div className="absolute -top-6 left-10 bg-[#006f73] text-white p-4 rounded-2xl shadow-md">
              <span className="text-2xl font-bold">&ldquo;</span>
            </div>
            <p className="text-lg sm:text-xl text-slate-700 leading-relaxed italic pt-4 mb-6">
              &ldquo;CUSucceed has made a remarkable impact on our students. The engaging training sessions greatly improved their soft skills, confidence, and readiness for the job market.&rdquo;
            </p>
            <div className="flex items-center justify-between border-t border-slate-100 pt-6">
              <div>
                <p className="font-bold text-slate-800 text-lg">Dr. Sameer Katekar</p>
                <p className="text-sm text-[#006f73] font-semibold">TPO, SKNSCOE</p>
              </div>
            </div>
          </div>

          {/* Contact Section */}
          <div className="grid gap-12 lg:grid-cols-2 items-start" id="contact">
            <div className="space-y-6">
              <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73] px-4 py-1.5 text-sm font-normal">Contact</Badge>
              <h2 className="text-3xl sm:text-4xl font-bold text-slate-800">
                We would love to hear from you.
              </h2>
              <p className="text-slate-600 text-base leading-relaxed">
                Reach out to discuss training programs for your institution or corporate organization.
              </p>
              <div className="space-y-4 pt-4">
                <a href="mailto:connect@cusucceed.in" className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm border border-slate-200/80 transition hover:border-[#006f73]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#006f73]/10 text-[#006f73]">
                    <Mail className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Email Us</p>
                    <p className="font-bold text-slate-800">connect@cusucceed.in</p>
                  </div>
                </a>
                <a href="tel:+918446686600" className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm border border-slate-200/80 transition hover:border-[#006f73]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#006f73]/10 text-[#006f73]">
                    <Phone className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Call Us</p>
                    <p className="font-bold text-slate-800">+91 84466 86600</p>
                  </div>
                </a>
                <a href="https://maps.google.com/?q=VTP+Kharadi+Pune" target="_blank" rel="noreferrer" className="flex items-center gap-4 rounded-2xl bg-white p-5 shadow-sm border border-slate-200/80 transition hover:border-[#006f73]">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#006f73]/10 text-[#006f73]">
                    <MapPin className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-500">Location</p>
                    <p className="font-bold text-slate-800">VTP, Kharadi, Pune</p>
                  </div>
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 sm:p-10 shadow-xl border border-slate-200/80">
              <h3 className="text-2xl font-bold text-[#006f73] mb-6">
                Send <span className="text-slate-800 font-normal">Your Words</span>
              </h3>
              <form className="space-y-5" onSubmit={(e) => { e.preventDefault(); alert("Thank you for your message! We will get back to you soon."); }}>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="name">Your Name*</label>
                  <input id="name" type="text" required className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-[#006f73] focus:outline-none focus:ring-1 focus:ring-[#006f73]" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="email">Your Email*</label>
                  <input id="email" type="email" required className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-[#006f73] focus:outline-none focus:ring-1 focus:ring-[#006f73]" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2" htmlFor="message">Your Message*</label>
                  <textarea id="message" rows={5} required className="w-full rounded-xl border border-slate-200 px-4 py-3 text-slate-800 focus:border-[#006f73] focus:outline-none focus:ring-1 focus:ring-[#006f73]"></textarea>
                </div>
                <Button type="submit" className="w-full bg-[#006f73] text-white hover:bg-[#14574f] py-3.5 font-bold text-base">
                  Send
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-8 text-center text-sm text-slate-500">
        <div className="container mx-auto max-w-7xl px-5 space-y-4">
          <img src="/landing/img/CUS.png" alt="CUSucceed" className="mx-auto h-10 w-auto mb-2" />
          <p>© {new Date().getFullYear()} CUSucceed. All rights reserved. Designed & Developed by Nexxera.</p>
          <div className="flex justify-center gap-6 font-medium text-slate-600">
            <Link href="/signup" className="hover:text-[#006f73]">Student Signup</Link>
            <Link href="/tpo-login" className="hover:text-#[006f73]">TPO Login</Link>
            <Link href="/admin-login" className="hover:text-[#006f73]">Admin Login</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
