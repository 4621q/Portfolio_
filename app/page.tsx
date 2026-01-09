"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react"; // For hamburger icon
import { FaPhoneAlt, FaWhatsapp, FaEnvelope, FaLinkedin } from "react-icons/fa";

export default function Home() {
  const pathname = usePathname();
  const [showModal, setShowModal] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);

  const navItems = [
    { name: "HOME", path: "/" },
    { name: "ABOUT", path: "/about" },
    { name: "SKILLS", path: "/skills" },
    { name: "PROJECTS", path: "/projects" },
  ];

  return (
    <main className="min-h-screen bg-[#010B18] text-white font-sans">
      {/* NAVIGATION */}
      <nav className="flex justify-between items-center px-6 md:px-12 py-6 relative z-50">
        <h1 className="text-2xl font-bold">Qamar</h1>

        {/* Desktop Nav */}
        <ul className="hidden md:flex space-x-6 text-sm">
          {navItems.map((item) => (
            <li key={item.path}>
              <Link href={item.path}>
                <span
                  className={`relative px-1 transition-all duration-200 ${
                    pathname === item.path
                      ? "text-white after:absolute after:left-0 after:bottom-0 after:w-full after:h-[2px] after:bg-white"
                      : "text-gray-400 hover:text-white hover:after:absolute hover:after:left-0 hover:after:bottom-0 hover:after:w-full hover:after:h-[2px] hover:after:bg-white"
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden">
          <button onClick={() => setIsNavOpen(!isNavOpen)}>
            {isNavOpen ? (
              <X className="w-6 h-6" />
            ) : (
              <Menu className="w-6 h-6" />
            )}
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {isNavOpen && (
          <div className="absolute top-20 left-0 w-full bg-[#010B18] border-t border-white/10 flex flex-col items-center space-y-6 py-8 md:hidden z-50">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setIsNavOpen(false)}
              >
                <span
                  className={`text-lg ${
                    pathname === item.path
                      ? "text-white font-semibold"
                      : "text-gray-400"
                  } hover:text-white`}
                >
                  {item.name}
                </span>
              </Link>
            ))}
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-20 gap-12">
        <div className="text-left max-w-lg">
          <p className="text-sm text-gray-300">Hi There, I&apos;m</p>
          <h2 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-yellow-300 my-2 animate-pulse">
            Qamardeen Abdulwaheed
          </h2>
          <h3 className="text-lg font-medium">Frontend Developer</h3>

          <div className="flex flex-wrap gap-2 mt-4">
            {["React", "Next.js", "Tailwind", "TypeScript"].map((tech) => (
              <span
                key={tech}
                className="bg-white/10 px-3 py-1 rounded-full text-sm border border-white/20 hover:scale-105 transition"
              >
                {tech}
              </span>
            ))}
          </div>

          <p className="text-sm text-gray-400 mt-4 leading-relaxed">
            I specialize in crafting responsive, interactive, and accessible web
            experiences using modern technologies like React, Next.js,
            TypeScript, and Tailwind CSS. With a strong eye for detail and
            design, I bring user interfaces to life ensuring every product
            delivers an engaging and seamless UI/UX experience. I&apos;m
            constantly evolving, with growing interests in full stack
            development, advanced software engineering, and AI-powered
            solutions.
          </p>

          <button
            onClick={() => setShowModal(true)}
            className="mt-6 px-6 py-3 bg-gradient-to-r from-indigo-500 to-pink-500 text-white font-medium rounded-lg shadow-lg hover:scale-105 transition-all"
          >
            Contact Me
          </button>
        </div>
        <div className="relative w-80 h-80 flex items-center justify-center group">
          {/* Outer rotating gradient circle */}
          <div className="absolute inset-0 rounded-full p-[3px] bg-gradient-to-br from-pink-500 to-purple-500 animate-spin-slow group-hover:scale-105 transition-transform duration-500"></div>

          {/* Inner circle (fixed) with dark background */}
          <div className="relative w-[19rem] h-[19rem] rounded-full overflow-hidden bg-[#010B18] flex items-center justify-center z-10 shadow-[0_0_30px_rgba(236,72,153,0.2)] group-hover:shadow-[0_0_50px_rgba(236,72,153,0.5)] transition-shadow duration-500">
            <Image
              src="/img/headshot.jpg"
              alt="Qamardeen Abdulwaheed"
              fill
              className="object-cover rounded-full object-[95%_15%] group-hover:scale-110 transition-transform duration-500"
            />
          </div>
        </div>
      </section>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
          <div className="relative w-full max-w-md rounded-2xl p-8 bg-white/10 backdrop-blur-xl shadow-2xl border border-white/20 text-white text-center animate-scaleIn">
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 tracking-wide bg-gradient-to-r from-cyan-400 via-pink-500 to-yellow-300 bg-clip-text text-transparent animate-shimmer">
              Let&apos;s Connect
            </h2>

            <p className="text-sm sm:text-base text-gray-300 mb-6">
              Feel free to reach out to me via any of the platforms below.
            </p>

            <div className="flex justify-center gap-6 text-3xl mb-6">
              {/* Telephone */}
              <a
                href="tel:+2348146219905"
                className="hover:scale-125 hover:text-green-400 transition-transform"
              >
                <FaPhoneAlt />
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/2348146219905"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-125 hover:text-green-500 transition-transform"
              >
                <FaWhatsapp />
              </a>

              {/* Gmail */}
              <a
                href="mailto:abdulwaheedqamar00@gmail.com"
                className="hover:scale-125 hover:text-rose-400 transition-transform"
              >
                <FaEnvelope />
              </a>
              {/* LinkedIn */}
              <a
                href="https://www.linkedin.com/in/qamardeen-abdulwaheed-2110492b6?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:scale-125 hover:text-blue-500 transition-transform"
              >
                <FaLinkedin />
              </a>
            </div>

            <button
              onClick={() => setShowModal(false)}
              className="mt-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-sm sm:text-base rounded-full shadow-lg hover:scale-105 transition"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}