export default function Home() {
const projects = [
{
title: "AI Resume Score Checker",
desc: "Analyzes resumes against job descriptions and provides ATS scores, keyword matching, strengths, and improvement suggestions.",
github: "https://github.com/Surabhi2620/ai-resume-score-checker",
live: "https://ai-resume-score-checker-p7vsodr0r-surbhi26.vercel.app",
},
{
title: "RAG Support Bot",
desc: "AI-powered support bot using Retrieval Augmented Generation for intelligent responses.",
github: "https://github.com/Surabhi2620/RAG-support-Bot-",
},
{
title: "Resume Screening System",
desc: "Automated resume screening and candidate evaluation system.",
github: "https://github.com/Surabhi2620/resume-screening-system",
},
{
title: "NLP Chatbot",
desc: "Natural Language Processing chatbot capable of understanding user intent.",
github: "https://github.com/Surabhi2620/chatbot-NLP3-",
},
{
title: "Currency Converter",
desc: "Currency conversion application with user-friendly interface.",
github: "https://github.com/Surabhi2620/currencyconverter",
},
{
title: "Library Book System",
desc: "Library management system for handling books and records.",
github: "https://github.com/Surabhi2620/Library-Book-System",
},
];

return ( <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white">
{/* Navbar */} <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/10 border-b border-white/10"> <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center"> <h1 className="font-bold text-xl">Surabhi Tikare</h1>

```
      <div className="hidden md:flex gap-6">
        <a href="#about">About</a>
        <a href="#skills">Skills</a>
        <a href="#projects">Projects</a>
        <a href="#contact">Contact</a>
      </div>
    </div>
  </nav>

  {/* Hero */}
  <section className="max-w-6xl mx-auto px-6 py-28 text-center">
    <h1 className="text-6xl font-bold mb-4">
      Surabhi Tikare
    </h1>

    <h2 className="text-2xl text-cyan-400 mb-6">
      Aspiring Software Developer & AI Enthusiast
    </h2>

    <p className="max-w-3xl mx-auto text-gray-300 text-lg">
      Passionate about building web applications, AI-powered tools,
      NLP systems, and practical software solutions that solve
      real-world problems.
    </p>

    <div className="flex flex-wrap justify-center gap-4 mt-8">
      <a
        href="#projects"
        className="px-6 py-3 rounded-xl bg-cyan-500 text-black font-semibold"
      >
        View Projects
      </a>

      <a
        href="https://github.com/Surabhi2620"
        target="_blank"
        className="px-6 py-3 rounded-xl border border-white/20"
      >
        GitHub
      </a>

      <a
        href="https://www.linkedin.com/in/surabhi-tikare-a1780b333/"
        target="_blank"
        className="px-6 py-3 rounded-xl border border-white/20"
      >
        LinkedIn
      </a>
    </div>
  </section>

  {/* About */}
  <section id="about" className="max-w-6xl mx-auto px-6 py-12">
    <div className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-3xl p-8">
      <h2 className="text-4xl font-bold mb-4">About Me</h2>

      <p className="text-gray-300 leading-8">
        I am an aspiring Software Developer with a strong interest in
        web development, artificial intelligence, and natural language
        processing. I enjoy building practical applications and
        continuously improving my technical skills through real-world
        projects.
      </p>
    </div>
  </section>

  {/* Skills */}
  <section id="skills" className="max-w-6xl mx-auto px-6 py-16">
    <h2 className="text-4xl font-bold mb-8">Skills</h2>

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
        "NLP",
        "RAG",
        "AI Tools",
        "Prompt Engineering",
      ].map((skill) => (
        <div
          key={skill}
          className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-2xl p-6 text-center"
        >
          {skill}
        </div>
      ))}
    </div>
  </section>

  {/* Projects */}
  <section id="projects" className="max-w-6xl mx-auto px-6 py-16">
    <h2 className="text-4xl font-bold mb-8">Projects</h2>

    <div className="grid md:grid-cols-2 gap-6">
      {projects.map((project) => (
        <div
          key={project.title}
          className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-3xl p-6"
        >
          <h3 className="text-2xl font-bold mb-3">
            {project.title}
          </h3>

          <p className="text-gray-300 mb-5">
            {project.desc}
          </p>

          <div className="flex gap-3 flex-wrap">
            <a
              href={project.github}
              target="_blank"
              className="px-4 py-2 rounded-xl border border-white/20"
            >
              GitHub
            </a>

            {"live" in project && (
              <a
                href={project.live}
                target="_blank"
                className="px-4 py-2 rounded-xl bg-cyan-500 text-black"
              >
                Live Demo
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  </section>

  {/* Contact */}
  <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
    <div className="backdrop-blur-lg bg-white/10 border border-white/10 rounded-3xl p-8 text-center">
      <h2 className="text-4xl font-bold mb-6">Contact</h2>

      <p className="mb-4">
        📧 surabhitikare@gmail.com
      </p>

      <div className="flex justify-center gap-4 flex-wrap">
        <a
          href="https://github.com/Surabhi2620"
          target="_blank"
          className="px-5 py-3 rounded-xl border border-white/20"
        >
          GitHub
        </a>

        <a
          href="https://www.linkedin.com/in/surabhi-tikare-a1780b333/"
          target="_blank"
          className="px-5 py-3 rounded-xl border border-white/20"
        >
          LinkedIn
        </a>
      </div>
    </div>
  </section>

  <footer className="text-center py-8 text-gray-400">
    © 2026 Surabhi Tikare • Built with Next.js & Tailwind CSS
  </footer>
</main>


);
}



