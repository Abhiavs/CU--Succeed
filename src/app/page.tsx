import Link from "next/link";
import { getServerSession } from "next-auth";
import { ArrowRight, Mail, MapPin, Phone, Play } from "lucide-react";
import { authOptions } from "@/lib/auth";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ThemeToggle } from "@/components/ThemeToggle";

const services = [
  ["Campus Recruitment Training", "stud.png", "Practical skills, comprehensive interview preparation, and industry insight that help students transition confidently into professional life."],
  ["Faculty Development Training", "facult.png", "Modern teaching methods, technology integration, and continuous professional growth for stronger academic outcomes."],
  ["Corporate Training", "emplo.png", "Focused learning that builds adaptable teams, aligns capability with business goals, and drives sustained success."],
];
const clients = ["logo1.png", "logo2.jpg", "logo3.png", "logo4.jpg", "logo5.jpg", "logo6.jpg", "logo7.jpg", "logo8.jpg", "logo9.jpg", "logo10.png", "logo11.jpeg", "logo12.jpeg", "logo13.png"];

export default async function Home() {
  const session = await getServerSession(authOptions);
  const dashboardHref = session ? session.user.role === "TPO" ? "/tpo" : session.user.role === "OFFICIAL" ? "/admin" : "/student" : "/signup";
  return <main className="min-h-screen overflow-x-hidden bg-white text-[#193335] dark:bg-[#0b2227] dark:text-[#e2f5ee]">
    <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/95 backdrop-blur dark:border-slate-800 dark:bg-[#0b2227]/95"><div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-6">
      <a href="#home" aria-label="CUSucceed home"><Img src="/landing/CUS.png" alt="CUSucceed" className="h-12 w-auto" /></a>
      <div className="hidden items-center gap-5 text-sm font-medium lg:flex"><a href="#services" className="hover:text-[#006f73]">Services</a><a href="#founder" className="hover:text-[#006f73]">Founder</a><a href="#why-us" className="hover:text-[#006f73]">Why us</a><a href="#clients" className="hover:text-[#006f73]">Clients</a><a href="#contact" className="hover:text-[#006f73]">Contact</a></div>
      <div className="flex items-center gap-2">
        <ThemeToggle />
        <Link href="/tpo-login">
          <Button variant="outline" size="sm" className="border-[#006f73] text-[#006f73] hover:bg-[#006f73]/10">
            TPO Login
          </Button>
        </Link>
        <Link href="/admin-login">
          <Button variant="outline" size="sm" className="border-[#006f73] text-[#006f73] hover:bg-[#006f73]/10">
            Admin Login
          </Button>
        </Link>
        <Link href={dashboardHref}>
          <Button size="sm" className="bg-[#006f73] text-white hover:bg-[#14574f]">
            {session ? "Dashboard" : "Get started"}
            <ArrowRight className="ml-1 h-4 w-4" />
          </Button>
        </Link>
      </div>
    </div></nav>

    <section id="home" className="bg-gradient-to-br from-[#f4fbfb] via-white to-[#e2f5ee] dark:from-[#0b2227] dark:via-[#0b2227] dark:to-[#143a41]"><div className="mx-auto grid max-w-7xl items-center gap-10 px-6 py-20 md:py-28 lg:grid-cols-2">
      <div className="space-y-7"><div><p className="text-5xl font-light tracking-tight text-[#006f73] sm:text-7xl">Top<span className="font-bold">Class</span></p><h1 className="mt-3 text-3xl font-semibold leading-tight sm:text-5xl">Training Company in <span className="text-[#006f73]">India</span></h1></div><div className="max-w-2xl space-y-4 leading-relaxed text-slate-600 dark:text-slate-300"><p>At CUSucceed, we foster growth in students and working professionals with the skills needed to excel in today&apos;s competitive job market.</p><p>With 12+ years of experience, we have trained more than 120,000 people nationwide and work with colleges and corporate organizations across India.</p></div><div className="flex flex-wrap gap-3"><Link href={dashboardHref}><Button className="bg-[#006f73] text-white hover:bg-[#14574f]">{session ? "Open dashboard" : "Create an account"}<ArrowRight className="ml-2 h-4 w-4" /></Button></Link><a href="https://www.youtube.com/watch?v=Eku4SjAyqJo" target="_blank" rel="noreferrer"><Button variant="outline" className="border-[#006f73] text-[#006f73] hover:bg-[#006f73]/10"><Play className="mr-2 h-4 w-4" />Watch documentary</Button></a></div></div>
      <div className="relative mx-auto w-full max-w-xl">
        <div className="absolute inset-8 rounded-full bg-[#6fbf58]/20 blur-3xl" />
        <video
          autoPlay
          muted
          loop
          playsInline
          className="relative mx-auto w-full max-w-md drop-shadow-2xl mix-blend-multiply dark:mix-blend-screen"
          aria-label="CUSucceed animated introduction"
        >
          <source src="/landing/video/hero.mp4" type="video/mp4" />
        </video>
      </div>
    </div></section>

    <section id="services" className="mx-auto max-w-7xl px-6 py-20"><Heading badge="Services">What we provide at <span className="text-[#006f73]">CUSucceed</span></Heading><div className="mt-12 grid gap-7 md:grid-cols-3">{services.map(([title, image, description]) => <article key={title} className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900"><div className="bg-[#e2f5ee] p-5 dark:bg-[#143a41]"><Img src={`/landing/services/${image}`} alt="" className="h-40 w-full object-contain" /></div><div className="space-y-3 p-6"><h2 className="text-xl font-bold">{title}</h2><p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">{description}</p></div></article>)}</div></section>

    <section className="border-y border-slate-200 bg-[#f4fbfb] py-20 dark:border-slate-800 dark:bg-[#143a41]/40"><div className="mx-auto max-w-6xl px-6"><Heading badge="Statistics">Our numbers <span className="text-[#006f73]">speak</span></Heading><div className="mt-12 grid gap-6 sm:grid-cols-3">{[["12+", "Years in industry", "years.png"], ["120,000+", "Trained nationwide", "trained.png"], ["30,000+", "Trainees placed", "placed.png"]].map(([number, label, icon]) => <div key={label} className="rounded-2xl bg-white p-7 text-center shadow-sm dark:bg-slate-900"><Img src={`/landing/icons/${icon}`} alt="" className="mx-auto mb-3 h-12 w-12 object-contain" /><p className="text-4xl font-black text-[#006f73]">{number}</p><p className="mt-1 font-semibold">{label}</p></div>)}</div></div></section>

    <section id="founder" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-2 lg:items-center"><div className="order-2 space-y-5 lg:order-1"><Badge variant="outline" className="border-[#006f73]/30 text-[#006f73]">The founder</Badge><h2 className="text-3xl font-bold sm:text-4xl">Mr. Shrikant Sundergiri</h2><p className="font-semibold text-[#006f73]">Founder, CUSucceed</p><p className="leading-relaxed text-slate-600 dark:text-slate-300">A motivational speaker, life coach, and corporate trainer with more than 12 years of experience, Shrikant has trained and coached over 50,000 people across India. His work helps students, professionals, women, and youth build the confidence to pursue their goals.</p><p className="leading-relaxed text-slate-600 dark:text-slate-300">His corporate training work includes reputed organizations such as NIKE, Mercedes, Barclays, Infosys, and Wipro.</p></div><div className="order-1 overflow-hidden rounded-3xl bg-[#e2f5ee] p-4 shadow-xl dark:bg-[#143a41] lg:order-2"><video autoPlay muted loop playsInline controls className="aspect-[4/3] w-full rounded-2xl object-cover" aria-label="Founder introduction"><source src="/landing/video/founder.mp4" type="video/mp4" /></video></div></section>

    <section id="why-us" className="bg-[#006f73] py-20 text-white"><div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1fr_0.8fr] lg:items-center"><div><Badge className="bg-white/15 text-white hover:bg-white/15">Why CUSucceed</Badge><h2 className="mt-4 text-3xl font-bold sm:text-4xl">Because we are ARMED</h2><div className="mt-8 grid gap-3 sm:grid-cols-2">{[["A", "Affordable"], ["R", "Result oriented"], ["M", "More than 100%"], ["E", "Ethical"], ["D", "Dive deep"]].map(([letter, value]) => <div key={letter} className="flex items-center gap-3 rounded-xl bg-white/10 p-3"><Img src={`/landing/values/${letter}.gif`} alt="" className="h-11 w-11 rounded-md object-cover" /><span>{value}</span></div>)}</div></div><div className="rounded-3xl bg-white/10 p-6"><Img src="/landing/icons/armed.png" alt="CUSucceed ARMED values" className="mx-auto max-h-96 w-full object-contain" /></div></div></section>

    <section id="clients" className="mx-auto max-w-7xl px-6 py-20"><Heading>Our <span className="text-[#006f73]">clients</span></Heading><div className="mt-12 grid grid-cols-2 gap-5 sm:grid-cols-4">{clients.map(logo => <div key={logo} className="flex h-28 items-center justify-center rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900"><Img src={`/landing/logos/${logo}`} alt="CUSucceed client" className="max-h-full max-w-full object-contain" /></div>)}</div></section>
    <section className="bg-[#f4fbfb] py-20 dark:bg-[#143a41]/40"><div className="mx-auto max-w-5xl px-6"><Heading badge="Testimonials">Our clients are our biggest <span className="text-[#006f73]">fans</span></Heading><blockquote className="mt-10 rounded-2xl border-l-4 border-[#006f73] bg-white p-8 text-lg leading-relaxed shadow-sm dark:bg-slate-900">“CUSucceed has made a remarkable impact on our students. The engaging training sessions greatly improved their soft skills, confidence, and readiness for the job market.”<footer className="mt-5 text-sm font-bold text-[#006f73]">— Dr. Sameer Katekar, TPO, SKNSCOE</footer></blockquote></div></section>
    <section id="contact" className="mx-auto grid max-w-7xl gap-10 px-6 py-20 lg:grid-cols-2"><div><Badge variant="outline" className="border-[#006f73]/30 text-[#006f73]">Contact</Badge><h2 className="mt-4 text-3xl font-bold sm:text-4xl">We would love to hear from you.</h2><p className="mt-4 text-slate-600 dark:text-slate-300">Reach out to discuss training for your institution or organization.</p></div><div className="grid gap-4 sm:grid-cols-3"><Contact icon={Mail} title="Email" text="connect@cusucceed.in" href="mailto:connect@cusucceed.in" /><Contact icon={Phone} title="Phone" text="+91 84466 86600" href="tel:+918446686600" /><Contact icon={MapPin} title="Location" text="VTP, Kharadi, Pune" href="https://maps.google.com/?q=VTP+Kharadi+Pune" /></div></section>
    <footer className="border-t border-slate-200 py-7 text-center text-sm text-slate-500 dark:border-slate-800"><p>© {new Date().getFullYear()} CUSucceed. All rights reserved.</p><div className="mt-3 flex justify-center gap-5"><Link href="/signup" className="hover:text-[#006f73]">Student signup</Link><Link href="/tpo-login" className="hover:text-[#006f73]">TPO login</Link><Link href="/admin-login" className="hover:text-[#006f73]">Admin login</Link></div></footer>
  </main>;
}

function Img({ src, alt, className }: { src: string; alt: string; className?: string }) { return <img src={src} alt={alt} className={className} />; }
function Heading({ badge, children }: { badge?: string; children: React.ReactNode }) { return <div className="text-center">{badge && <Badge variant="outline" className="border-[#006f73]/30 text-[#006f73]">{badge}</Badge>}<h2 className="mt-3 text-3xl font-bold sm:text-4xl">{children}</h2></div>; }
function Contact({ icon: Icon, title, text, href }: { icon: typeof Mail; title: string; text: string; href: string }) { return <a href={href} className="rounded-xl border border-slate-200 p-5 transition hover:border-[#006f73] dark:border-slate-800"><Icon className="h-5 w-5 text-[#006f73]" /><p className="mt-3 text-sm font-bold">{title}</p><p className="mt-1 break-words text-sm text-slate-600 dark:text-slate-300">{text}</p></a>; }
