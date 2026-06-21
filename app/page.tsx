export default function Home() {
  return (
    <main className="bg-black text-white min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 w-full bg-black/80 backdrop-blur border-b border-gray-800 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between">
          <h1 className="font-bold text-xl">Surabhi Tikare</h1>

          <div className="flex gap-6 text-gray-300">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section
        id="about"
        className="min-h-screen flex flex-col justify-center items-center text-center px-6"
      >
        <h1 className="text-6xl font-bold mb-6">
          Surabhi Tikare
        </h1>

        <h2 className="text-2xl text-gray-400 mb-6">
          Aspiring Software Developer
        </h2>

        <p className="max-w-3xl text-lg text-gray-300">
          Building web applications with React, Next.js and AI-powered
          solutions. Passionate about software development, problem-solving,
          and creating practical tools that improve everyday workflows.
        </p>

        <div className="flex gap-4 mt-8">
          <a
            href="#projects"
            className="px-6 py-3 rounded-lg bg-white text-black font-semibold"
          >
            View Projects
          </a>

          <a
            href="https://github.com/Surabhi2620"
            target="_blank"
            className="px-6 py-3 rounded-lg border border-gray-600"
          >
            GitHub
          </a>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-5xl font-bold mb-12">Skills</h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "HTML",
            "CSS",
            "JavaScript",
            "React",
            "Next.js",
            "Python",
            "Git",
            "GitHub",
            "AI Tools",
          ].map((skill) => (
            <div
              key={skill}
              className="bg-zinc-900 rounded-2xl p-8 text-center text-2xl hover:scale-105 transition"
            >
              {skill}
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-5xl font-bold mb-12">Projects</h2>

        <div className="bg-zinc-900 rounded-3xl p-10">
          <h3 className="text-4xl font-bold mb-4">
            AI Resume Score Checker
          </h3>

          <p className="text-gray-400 text-lg mb-6">
            Analyzes resumes against job descriptions and provides ATS scores,
            keyword matching, strengths, and improvement suggestions.
          </p>

          <div className="flex flex-wrap gap-3 mb-8">
            {[
              "Next.js",
              "React",
              "TypeScript",
              "Tailwind CSS",
              "Vercel",
            ].map((tech) => (
              <span
                key={tech}
                className="bg-black px-4 py-2 rounded-full border border-gray-700"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            <a
              href="https://ai-resume-score-checker-p7vsodr0r-surbhi26.vercel.app"
              target="_blank"
              className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
            >
              Live Demo
            </a>

            <a
              href="https://github.com/Surabhi2620/ai-resume-score-checker"
              target="_blank"
              className="border border-gray-500 px-6 py-3 rounded-lg"
            >
              GitHub
            </a>
          </div>
        </div>

        {/* Portfolio Project */}
        <div className="bg-zinc-900 rounded-3xl p-10 mt-8">
          <h3 className="text-4xl font-bold mb-4">
            Personal Portfolio
          </h3>

          <p className="text-gray-400 text-lg">
            Responsive portfolio website built using Next.js and Tailwind CSS
            to showcase skills, projects, and development journey.
          </p>
        </div>
      </section>

      {/* GitHub Section */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-5xl font-bold mb-12">
          GitHub Profile
        </h2>

        <div className="bg-zinc-900 rounded-3xl p-10">
          <p className="text-xl text-gray-300 mb-6">
            Continuously learning, building projects, and exploring modern web
            development technologies.
          </p>

          <a
            href="https://github.com/Surabhi2620"
            target="_blank"
            className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
          >
            Visit GitHub
          </a>
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="max-w-6xl mx-auto px-6 py-20 text-center"
      >
        <h2 className="text-5xl font-bold mb-12">Contact</h2>

        <div className="flex flex-wrap justify-center gap-4">
          <a
            href="mailto:your-email@example.com"
            className="bg-white text-black px-6 py-3 rounded-lg font-semibold"
          >
            Email
          </a>

          <a
            href="https://github.com/Surabhi2620"
            target="_blank"
            className="border border-gray-500 px-6 py-3 rounded-lg"
          >
            GitHub
          </a>

          <a
            href="#"
            className="border border-gray-500 px-6 py-3 rounded-lg"
          >
            LinkedIn
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-500">
        © 2026 Surabhi Tikare • Built with Next.js & Tailwind CSS
      </footer>
    </main>
  );
}


