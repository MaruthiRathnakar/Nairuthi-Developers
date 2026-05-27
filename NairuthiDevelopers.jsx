import React, { useState, useEffect } from "react";
import {
  Menu,
  X,
  MapPin,
  Phone,
  Mail,
  Building2,
  Trees,
  Home,
  Compass,
  Award,
  Users,
  Calendar,
  ArrowRight,
  PlayCircle,
  ChevronRight,
  Facebook,
  Instagram,
  Youtube,
  Linkedin,
  CheckCircle2,
  Send,
} from "lucide-react";

export default function NairuthiDevelopersSite() {
  const [navOpen, setNavOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeProject, setActiveProject] = useState(0);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "CLR Smart City",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Services", href: "#services" },
    { label: "Contact", href: "#contact" },
  ];

  const stats = [
    { value: "15+", label: "Years of Excellence", icon: Calendar },
    { value: "20+", label: "Layouts Developed", icon: Compass },
    { value: "2000+", label: "Happy Families", icon: Users },
    { value: "10+", label: "Awards & Recognitions", icon: Award },
  ];

  const projects = [
    {
      title: "CLR Smart City",
      tag: "Gated Villa Community",
      location: "Bellary, Karnataka",
      status: "Ongoing — Flagship",
      desc:
        "A premium gated villa community designed for modern living. Smart infrastructure, lush green avenues, clubhouse, swimming pool, and 24/7 security in the heart of Bellary.",
      img:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1200&q=80&auto=format&fit=crop",
      highlights: [
        "Smart gated community",
        "Premium villa plots",
        "Clubhouse & amenities",
        "Wide BT roads & avenue plantation",
      ],
    },
    {
      title: "Delhi Public School — Kappagal Road",
      tag: "Institutional Development",
      location: "Kappagal Road, Bellary",
      status: "Completed",
      desc:
        "Site development and institutional layout work for DPS on Kappagal Road — bringing world-class education infrastructure to Bellary.",
      img:
        "https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80&auto=format&fit=crop",
      highlights: [
        "Institutional zoning",
        "Wide approach roads",
        "Landscaped campus surrounds",
        "Strategic Kappagal Road location",
      ],
    },
    {
      title: "Nairuthi Greens",
      tag: "Residential Layout",
      location: "Bellary Outskirts",
      status: "Sold Out",
      desc:
        "A well-planned residential layout with BMRDA-style approvals, parks, and underground utilities. Trusted by 200+ families.",
      img:
        "https://images.unsplash.com/photo-1592595896616-c37162298647?w=1200&q=80&auto=format&fit=crop",
      highlights: [
        "DTCP-compliant layout",
        "Underground drainage",
        "Parks & open spaces",
        "Vaastu-aligned plots",
      ],
    },
    {
      title: "Nairuthi Heritage Enclave",
      tag: "Premium Plots",
      location: "Bellary",
      status: "Completed",
      desc:
        "Heritage-inspired residential enclave with tree-lined streets, gated entry, and premium plot dimensions.",
      img:
        "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=1200&q=80&auto=format&fit=crop",
      highlights: [
        "Gated entry",
        "Tree-lined avenues",
        "Premium plot sizes",
        "Clear titles & approvals",
      ],
    },
  ];

  const services = [
    {
      icon: Compass,
      title: "Layout Development",
      desc:
        "End-to-end residential and commercial layout planning, approvals, and execution across Bellary and surrounding regions.",
    },
    {
      icon: Building2,
      title: "Gated Villa Communities",
      desc:
        "Modern gated communities with smart amenities, clubhouses, security, and thoughtfully landscaped open spaces.",
    },
    {
      icon: Home,
      title: "Plot Sales & Investment",
      desc:
        "DTCP-compliant plots with clear titles, ready-to-build infrastructure, and strong long-term appreciation.",
    },
    {
      icon: Trees,
      title: "Landscape & Infrastructure",
      desc:
        "Avenue plantation, underground utilities, BT roads, parks, and water management built to last decades.",
    },
    {
      icon: Award,
      title: "Institutional Development",
      desc:
        "Site planning and development for schools, campuses, and institutional buildings — including DPS Kappagal Road.",
    },
    {
      icon: Users,
      title: "Real Estate Consulting",
      desc:
        "15+ years of local expertise to guide you through land acquisition, approvals, and investment strategy in Bellary.",
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setForm({
      name: "",
      email: "",
      phone: "",
      interest: "CLR Smart City",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {/* NAV */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-slate-950/95 backdrop-blur-md shadow-2xl py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <a href="#home" className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black text-lg shadow-lg shadow-amber-500/30">
              N
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold tracking-wide text-lg">
                NAIRUTHI
              </div>
              <div className="text-amber-400 text-[10px] uppercase tracking-[0.25em]">
                Developers · Bellary
              </div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                className="text-sm font-medium text-slate-200 hover:text-amber-400 transition-colors relative group"
              >
                {l.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
            <a
              href="#contact"
              className="ml-2 px-5 py-2 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-semibold transition-all shadow-lg shadow-amber-500/20 hover:shadow-amber-400/40"
            >
              Enquire Now
            </a>
          </div>

          <button
            className="md:hidden text-white"
            onClick={() => setNavOpen(!navOpen)}
            aria-label="Toggle menu"
          >
            {navOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {navOpen && (
          <div className="md:hidden bg-slate-950/98 border-t border-slate-800 px-6 py-6 flex flex-col gap-4">
            {navLinks.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={() => setNavOpen(false)}
                className="text-slate-200 hover:text-amber-400 py-2 border-b border-slate-800/60"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setNavOpen(false)}
              className="mt-2 px-5 py-3 rounded-full bg-amber-500 text-slate-950 text-center font-semibold"
            >
              Enquire Now
            </a>
          </div>
        )}
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative min-h-screen flex items-center overflow-hidden pt-24"
      >
        {/* background image */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=1920&q=80&auto=format&fit=crop')",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-950/40"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950"></div>

        <div className="relative max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center py-20">
          <div>
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-medium tracking-wider uppercase mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse"></span>
              Building Bellary Since 2010
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-black text-white leading-[1.05] tracking-tight">
              Crafting{" "}
              <span className="bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 bg-clip-text text-transparent">
                Landmarks
              </span>
              <br />
              of Bellary.
            </h1>
            <p className="mt-6 text-lg text-slate-300 max-w-xl leading-relaxed">
              From <span className="text-amber-400 font-semibold">CLR Smart City</span> — our flagship gated villa community — to <span className="text-amber-400 font-semibold">Delhi Public School, Kappagal Road</span>, we've built 20+ premium layouts over 15 years of trusted development.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition-all shadow-xl shadow-amber-500/30"
              >
                Explore Projects
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </a>
              <a
                href="https://www.youtube.com/@nairuthidevelopers9868/videos"
                target="_blank"
                rel="noreferrer"
                className="group inline-flex items-center gap-2 px-7 py-3.5 rounded-full border border-slate-600 hover:border-amber-400 hover:text-amber-400 text-white font-semibold transition-all"
              >
                <PlayCircle size={20} />
                Watch CLR Smart City
              </a>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="border-l-2 border-amber-500/60 pl-3">
                  <div className="text-2xl md:text-3xl font-black text-white">
                    {s.value}
                  </div>
                  <div className="text-xs text-slate-400 uppercase tracking-wider mt-1">
                    {s.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: featured video card */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden border border-amber-500/20 shadow-2xl shadow-amber-900/30 group">
              <div className="aspect-video bg-slate-900 relative">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/videoseries?list=UU6RGbmapnp8_iM0f84926jA&rel=0&modestbranding=1"
                  title="Nairuthi Developers — CLR Smart City & Latest Projects"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="p-6 bg-slate-900/95 backdrop-blur">
                <div className="text-amber-400 text-xs uppercase tracking-wider font-semibold">
                  Latest Project
                </div>
                <div className="text-white text-xl font-bold mt-1">
                  CLR Smart City — Gated Villa Community
                </div>
                <div className="text-slate-400 text-sm mt-1 flex items-center gap-1.5">
                  <MapPin size={14} /> Bellary, Karnataka
                </div>
              </div>
            </div>
            <div className="absolute -top-4 -right-4 px-4 py-2 bg-amber-500 text-slate-950 text-xs font-bold rounded-full shadow-xl rotate-3">
              NOW BOOKING
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="relative py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-32 h-32 border border-amber-500/40 rounded-2xl"></div>
            <img
              src="https://images.unsplash.com/photo-1572120360610-d971b9d7767c?w=1000&q=80&auto=format&fit=crop"
              alt="Nairuthi Developers"
              className="relative rounded-2xl shadow-2xl w-full"
            />
            <div className="absolute -bottom-6 -right-6 bg-amber-500 text-slate-950 p-6 rounded-2xl shadow-2xl">
              <div className="text-4xl font-black">15+</div>
              <div className="text-xs uppercase tracking-wider font-semibold mt-1">
                Years of
                <br />
                Trust
              </div>
            </div>
          </div>

          <div>
            <div className="text-amber-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3">
              About Nairuthi Developers
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Bellary's most{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-600 bg-clip-text text-transparent">
                trusted name
              </span>{" "}
              in layout development.
            </h2>
            <p className="mt-6 text-slate-300 leading-relaxed text-lg">
              For over a decade and a half, Nairuthi Developers has shaped the skyline and streetscapes of Bellary. From thoughtfully planned residential layouts to institutional landmarks like Delhi Public School on Kappagal Road and our flagship CLR Smart City — we deliver projects that families and institutions trust for generations.
            </p>

            <div className="mt-8 space-y-3">
              {[
                "20+ successfully delivered layouts across Bellary",
                "DTCP-compliant approvals & clear-title plots",
                "Modern infrastructure: BT roads, UGD, water, power",
                "On-time delivery backed by 15+ years of expertise",
              ].map((point) => (
                <div key={point} className="flex items-start gap-3">
                  <CheckCircle2
                    size={20}
                    className="text-amber-400 mt-0.5 flex-shrink-0"
                  />
                  <span className="text-slate-200">{point}</span>
                </div>
              ))}
            </div>

            <div className="mt-10 flex gap-4">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition-all"
              >
                View Our Work <ChevronRight size={18} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-slate-600 hover:border-amber-400 text-white font-semibold transition-all"
              >
                Talk to Us
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section
        id="projects"
        className="relative py-24 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-amber-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3">
              Our Portfolio
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Projects that{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-600 bg-clip-text text-transparent">
                define Bellary
              </span>
            </h2>
            <p className="mt-4 text-slate-400 text-lg">
              20+ layouts. 15 years. One commitment — building landmarks that last.
            </p>
          </div>

          {/* Featured project showcase */}
          <div className="grid md:grid-cols-5 gap-6 mb-12">
            <div className="md:col-span-2 flex md:flex-col gap-3 overflow-x-auto md:overflow-visible">
              {projects.map((p, i) => (
                <button
                  key={p.title}
                  onClick={() => setActiveProject(i)}
                  className={`text-left p-5 rounded-xl border transition-all flex-shrink-0 md:flex-shrink w-72 md:w-auto ${
                    activeProject === i
                      ? "bg-amber-500/10 border-amber-500/60 shadow-lg shadow-amber-500/10"
                      : "bg-slate-900/50 border-slate-800 hover:border-slate-700"
                  }`}
                >
                  <div
                    className={`text-xs uppercase tracking-wider font-semibold ${
                      activeProject === i ? "text-amber-400" : "text-slate-500"
                    }`}
                  >
                    {p.tag}
                  </div>
                  <div className="text-white font-bold text-lg mt-1">
                    {p.title}
                  </div>
                  <div className="text-slate-400 text-sm mt-1 flex items-center gap-1">
                    <MapPin size={12} /> {p.location}
                  </div>
                </button>
              ))}
            </div>

            <div className="md:col-span-3">
              <div className="relative rounded-2xl overflow-hidden border border-slate-800 shadow-2xl">
                <div className="aspect-[4/3] md:aspect-[16/10] relative">
                  <img
                    src={projects[activeProject].img}
                    alt={projects[activeProject].title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
                  <div className="absolute top-4 right-4 px-3 py-1.5 bg-amber-500 text-slate-950 text-xs font-bold rounded-full">
                    {projects[activeProject].status}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <div className="text-amber-400 text-xs uppercase tracking-wider font-semibold">
                      {projects[activeProject].tag}
                    </div>
                    <div className="text-white text-2xl md:text-3xl font-black mt-1">
                      {projects[activeProject].title}
                    </div>
                    <div className="text-slate-300 text-sm flex items-center gap-1 mt-1">
                      <MapPin size={14} /> {projects[activeProject].location}
                    </div>
                  </div>
                </div>
                <div className="p-6 bg-slate-900">
                  <p className="text-slate-300 leading-relaxed">
                    {projects[activeProject].desc}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3">
                    {projects[activeProject].highlights.map((h) => (
                      <div
                        key={h}
                        className="flex items-center gap-2 text-sm text-slate-200"
                      >
                        <CheckCircle2
                          size={16}
                          className="text-amber-400 flex-shrink-0"
                        />
                        {h}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-10">
            <a
              href="https://www.youtube.com/@nairuthidevelopers9868/videos"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-amber-500/40 hover:bg-amber-500 hover:text-slate-950 text-amber-400 font-semibold transition-all"
            >
              <Youtube size={20} /> See all projects on YouTube
            </a>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="relative py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="text-amber-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3">
              What We Do
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white">
              Full-spectrum{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-600 bg-clip-text text-transparent">
                real estate development
              </span>
            </h2>
            <p className="mt-4 text-slate-400 text-lg">
              From master planning to handover — every detail crafted in-house.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s) => {
              const Icon = s.icon;
              return (
                <div
                  key={s.title}
                  className="group relative p-8 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 hover:border-amber-500/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-amber-900/20"
                >
                  <div className="w-14 h-14 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center mb-5 group-hover:bg-amber-500 group-hover:border-amber-500 transition-all">
                    <Icon
                      size={26}
                      className="text-amber-400 group-hover:text-slate-950 transition-colors"
                    />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-slate-400 leading-relaxed">{s.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA strip */}
      <section className="relative py-16 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-600 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_50%_50%,_white_1px,_transparent_1px)] [background-size:24px_24px]"></div>
        <div className="relative max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="text-slate-950 text-2xl md:text-3xl font-black">
              Ready to invest in Bellary's most promising layouts?
            </div>
            <div className="text-slate-900/80 mt-2">
              Schedule a site visit to CLR Smart City today.
            </div>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-slate-950 hover:bg-slate-800 text-amber-400 font-bold transition-all shadow-2xl"
          >
            Book Site Visit <ArrowRight size={18} />
          </a>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="relative py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <div className="text-amber-400 text-xs uppercase tracking-[0.3em] font-semibold mb-3">
              Get in Touch
            </div>
            <h2 className="text-4xl md:text-5xl font-black text-white leading-tight">
              Let's build your{" "}
              <span className="bg-gradient-to-r from-amber-300 to-amber-600 bg-clip-text text-transparent">
                next chapter
              </span>{" "}
              in Bellary.
            </h2>
            <p className="mt-5 text-slate-300 leading-relaxed">
              Whether you're booking a plot at CLR Smart City, exploring investment opportunities, or planning a new project — our team is here to help.
            </p>

            <div className="mt-10 space-y-5">
              <ContactRow
                icon={MapPin}
                title="Office Address"
                lines={["Nairuthi Developers", "Bellary, Karnataka — 583101"]}
              />
              <ContactRow
                icon={Phone}
                title="Call Us"
                lines={["+91 XXXXX XXXXX", "Mon – Sat · 9:30 AM – 7:00 PM"]}
              />
              <ContactRow
                icon={Mail}
                title="Email"
                lines={["info@nairuthidevelopers.com"]}
              />
            </div>

            <div className="mt-8 flex gap-3">
              {[Facebook, Instagram, Youtube, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="https://www.youtube.com/@nairuthidevelopers9868/videos"
                  target="_blank"
                  rel="noreferrer"
                  className="w-11 h-11 rounded-full border border-slate-700 hover:border-amber-400 hover:bg-amber-500 hover:text-slate-950 text-slate-300 flex items-center justify-center transition-all"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-900 to-slate-900/50 border border-slate-800 rounded-2xl p-8 shadow-2xl">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 rounded-full bg-amber-500/20 border border-amber-500/50 flex items-center justify-center mb-4">
                  <CheckCircle2 size={32} className="text-amber-400" />
                </div>
                <h3 className="text-2xl font-bold text-white">
                  Thank you!
                </h3>
                <p className="text-slate-300 mt-2 max-w-sm">
                  We've received your enquiry. Our team will reach out within
                  one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Send us an enquiry
                </h3>

                <Field
                  label="Full Name"
                  value={form.name}
                  onChange={(v) => setForm({ ...form, name: v })}
                  required
                />
                <div className="grid sm:grid-cols-2 gap-4">
                  <Field
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(v) => setForm({ ...form, email: v })}
                    required
                  />
                  <Field
                    label="Phone"
                    type="tel"
                    value={form.phone}
                    onChange={(v) => setForm({ ...form, phone: v })}
                    required
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Interested In
                  </label>
                  <select
                    value={form.interest}
                    onChange={(e) =>
                      setForm({ ...form, interest: e.target.value })
                    }
                    className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-lg px-4 py-3 text-white outline-none transition"
                  >
                    <option>CLR Smart City</option>
                    <option>Residential Plot</option>
                    <option>Villa Booking</option>
                    <option>Institutional Project</option>
                    <option>General Enquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-lg px-4 py-3 text-white outline-none transition resize-none"
                    placeholder="Tell us about your requirements..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold transition-all shadow-lg shadow-amber-500/30"
                >
                  Send Enquiry <Send size={16} />
                </button>

                <p className="text-xs text-slate-500 text-center">
                  We respect your privacy. Your details are never shared.
                </p>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="relative pt-16 pb-8 bg-slate-950 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-10">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-slate-950 font-black">
                  N
                </div>
                <div>
                  <div className="text-white font-bold text-lg">
                    NAIRUTHI DEVELOPERS
                  </div>
                  <div className="text-amber-400 text-[10px] uppercase tracking-[0.25em]">
                    Building Bellary Since 2010
                  </div>
                </div>
              </div>
              <p className="mt-5 text-slate-400 max-w-md leading-relaxed">
                A trusted name in layout development and gated communities in Bellary. 20+ landmark projects delivered with integrity and craftsmanship.
              </p>
            </div>

            <div>
              <div className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                Quick Links
              </div>
              <div className="space-y-2">
                {navLinks.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    className="block text-slate-400 hover:text-amber-400 text-sm transition-colors"
                  >
                    {l.label}
                  </a>
                ))}
              </div>
            </div>

            <div>
              <div className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">
                Contact
              </div>
              <div className="space-y-3 text-sm text-slate-400">
                <div className="flex items-start gap-2">
                  <MapPin size={16} className="text-amber-400 mt-0.5" />
                  Bellary, Karnataka
                </div>
                <div className="flex items-start gap-2">
                  <Phone size={16} className="text-amber-400 mt-0.5" />
                  +91 XXXXX XXXXX
                </div>
                <div className="flex items-start gap-2">
                  <Mail size={16} className="text-amber-400 mt-0.5" />
                  info@nairuthidevelopers.com
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="text-slate-500 text-sm">
              © 2026 Nairuthi Developers, Bellary. All rights reserved.
            </div>
            <div className="text-slate-500 text-xs">
              Designed with craftsmanship · Built to last.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function ContactRow({ icon: Icon, title, lines }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center flex-shrink-0">
        <Icon size={18} className="text-amber-400" />
      </div>
      <div>
        <div className="text-white font-semibold">{title}</div>
        {lines.map((l) => (
          <div key={l} className="text-slate-400 text-sm">
            {l}
          </div>
        ))}
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", required }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
        {label} {required && <span className="text-amber-400">*</span>}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="w-full bg-slate-950 border border-slate-700 focus:border-amber-400 rounded-lg px-4 py-3 text-white outline-none transition"
      />
    </div>
  );
}
