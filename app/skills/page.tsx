"use client";

export default function SkillsPage() {
  const coreSkills = [
    "React",
    "Next.js",
    "Vite + React",
    "JavaScript",
    "TypeScript",
    "Tailwind CSS",
    "HTML",
    "CSS",
  ];

  const otherSkills = ["WordPress", "Git", "Responsive Design", "REST APIs"];

  return (
    <main className="min-h-screen bg-[#010B18] text-white px-6 md:px-12 py-20">
      <h1 className="text-4xl font-bold mb-6">Skills</h1>

      <p className="text-gray-300 text-sm sm:text-base max-w-2xl mb-8 leading-relaxed">
        Over the course of my development journey, I&apos;ve gained hands-on experience with modern frontend
        technologies, tools, and frameworks. Below are some of the technologies and tools I use
        regularly to build responsive, performant, and user-focused web applications.
      </p>

      <div className="mb-8">
        <h2 className="text-xl font-semibold mb-4">Core Technologies</h2>
        <div className="flex flex-wrap gap-4">
          {coreSkills.map((skill) => (
            <span
              key={skill}
              className="bg-white/10 px-4 py-2 rounded-full text-sm border border-white/20 hover:scale-105 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h2 className="text-xl font-semibold mb-4">Other Tools & Platforms</h2>
        <div className="flex flex-wrap gap-4">
          {otherSkills.map((skill) => (
            <span
              key={skill}
              className="bg-white/10 px-4 py-2 rounded-full text-sm border border-white/20 hover:scale-105 transition"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}