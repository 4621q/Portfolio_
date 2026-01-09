"use client";

import { motion } from "framer-motion";

export default function ProjectsPage() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio built with Next.js and Tailwind CSS to showcase my work, skills, and experience with clean UI and fast performance.",
      link: "/", // Replace with actual portfolio project link
      image: "/img/portfolioimg4.jpg", // Add your image path
      tech: ["Next.js", "Tailwind CSS", "TypeScript"],
    },
    {
      title: "Stardelite Solutions Website",
      description:
        "Corporate website for Stardelite Solutions, built using Next.js and Tailwind CSS. Implemented responsive UI, reusable components, SEO optimization, and smooth animations.",
      link: "https://www.stardelitesolutions.com/",
      image: "/img/portfolioimg4.jpg", // Add your image path
      tech: ["Next.js", "Tailwind CSS", "Framer Motion", "Vercel"],
    },
    {
      title: "WinMatch",
      description:
        "A football prediction platform featuring user authentication, dynamic betting logic, and responsive dashboards. Contributed to UI design and implementation after graduation.",
      link: "https://win-match-web-staging.vercel.app/",
      image: "/img/portfolioimg4.jpg", // Add your image path
      tech: ["Next.js", "Tailwind CSS", "Redux", "TypeScript"],
    },
  ];

  return (
    <main className="min-h-screen bg-[#010B18] text-white px-6 md:px-12 py-20">
      <motion.h1
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold mb-10 text-center"
      >
        Projects
      </motion.h1>

      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, index) => (
          <motion.a
            key={index}
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: index * 0.2 }}
            className="bg-white/5 rounded-2xl overflow-hidden border border-white/10 shadow-lg hover:shadow-2xl transition-transform hover:scale-[1.04] group relative"
          >
            {/* Project Image */}
            <div className="relative w-full h-48 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              {/* Gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>

            {/* Card Content */}
            <div className="p-6">
              <h2 className="text-2xl font-semibold mb-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r from-cyan-400 to-pink-500 transition-all">
                {project.title}
              </h2>
              <p className="text-gray-400 text-sm mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.map((tech, idx) => (
                  <span
                    key={idx}
                    className="text-xs px-3 py-1 bg-white/10 rounded-full border border-white/20 text-gray-300"
                  >
                    {tech}
                  </span>
                ))}
              </div>
              <p className="text-sm text-cyan-400 underline group-hover:text-pink-400 transition">
                View Project ↗
              </p>
            </div>
          </motion.a>
        ))}
      </div>
    </main>
  );
}