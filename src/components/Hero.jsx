import { ArrowUpRight, Download } from 'lucide-react'

const Hero = () => {
  return (
    <section
      id="home"
      className="mx-auto grid min-h-[650px] max-w-6xl items-center gap-14 px-6 py-24 md:grid-cols-2"
    >

      {/* Introduction */}
      <div className="animate-[fadeUp_0.8s_ease_both]">

        <div className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#303a2a] bg-[#141c13] px-4 py-2 text-sm text-[#A3E635]">
          <span className="h-2 w-2 rounded-full bg-[#A3E635]" />
          Computer Science Student
        </div>

        <h1 className="font-display text-5xl font-bold leading-tight text-white">
          Hello, I'm
          <br />
          <span className="text-[#A3E635]">
            Shristi Rai.
          </span>
        </h1>

        <h2 className="mt-6 text-xl font-medium text-zinc-300">
          Aspiring Full-Stack Developer
        </h2>

        <p className="mt-6 max-w-lg text-base leading-8 text-zinc-400">
          I'm a BCA student passionate about software development,
          web technologies, and building practical applications.
          I enjoy learning new technologies and turning ideas
          into meaningful digital experiences.
        </p>

        {/* Buttons */}
        <div className="mt-9 flex flex-wrap gap-4">

          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-lg bg-[#A3E635] px-5 py-3 text-sm font-semibold text-[#111827] transition-all duration-300 hover:-translate-y-1 hover:bg-lime-300"
          >
            Explore Projects
            <ArrowUpRight size={18} />
          </a>

          <a
            href="/resume.pdf"
            download
            className="inline-flex items-center gap-2 rounded-lg border border-[#3f454d] px-5 py-3 text-sm font-semibold text-zinc-200 transition-all duration-300 hover:border-[#A3E635] hover:text-[#A3E635]"
          >
            Download CV
            <Download size={18} />
          </a>

        </div>

        {/* Social links */}
        <div className="mt-9 flex gap-6">
          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-zinc-400 transition-colors hover:text-[#A3E635]"
          >
            Github
          </a>

          <a
            href="https://linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-zinc-400 transition-colors hover:text-[#A3E635]"
          >
            Linkedin 
          </a>
        </div>

      </div>

      {/* Code Editor Illustration */}
      <div className="animate-[fadeUp_1s_ease_both]">

        <div className="overflow-hidden rounded-xl border border-[#303840] bg-[#14191f] shadow-2xl shadow-black/30 transition-transform duration-300 hover:-translate-y-1.5">

          <div className="flex h-12 items-center gap-2 bg-[#1c232b] px-4">

            <span className="h-3 w-3 rounded-full bg-red-400" />
            <span className="h-3 w-3 rounded-full bg-yellow-400" />
            <span className="h-3 w-3 rounded-full bg-lime-400" />

            <span className="ml-3 text-xs text-zinc-400">
              developer.js
            </span>

          </div>

          <div className="overflow-x-auto p-7 font-mono text-sm leading-8 text-zinc-200">

            <p>
              <span className="text-purple-400">const</span>{" "}
              developer = {"{"}
            </p>

            <p className="pl-5">
              <span className="text-blue-400">name</span>:{" "}
              <span className="text-[#A3E635]">"Shristi Rai"</span>,
            </p>

            <p className="pl-5">
              <span className="text-blue-400">role</span>:{" "}
              <span className="text-[#A3E635]">"Student"</span>,
            </p>

            <p className="pl-5">
              <span className="text-blue-400">skills</span>: [
            </p>

            <p className="pl-10 text-[#A3E635]">"React",</p>
            <p className="pl-10 text-[#A3E635]">"JavaScript",</p>
            <p className="pl-10 text-[#A3E635]">"Node.js"</p>

            <p className="pl-5">],</p>

            <p className="pl-5">
              <span className="text-blue-400">learning</span>:{" "}
              <span className="text-[#A3E635]">"Every day"</span>
            </p>

            <p>{"};"}</p>

          </div>
        </div>

      </div>

    </section>
  );
}


export default Hero
