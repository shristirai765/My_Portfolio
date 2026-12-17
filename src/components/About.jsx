import React from 'react'

const About = () => {
  return (
     <section
      id="about"
      className="scroll-mt-24 border-t border-[#22272e] px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#A3E635]">
            Get to know me
          </p>

          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
            About Me<span className="text-[#A3E635]">.</span>
          </h2>
        </div>

        <div className="grid gap-12 md:grid-cols-2 md:items-center">

          {/* About description */}
          <div>
            <h3 className="mb-5 text-2xl font-semibold text-zinc-200">
              A student passionate about technology and development.
            </h3>

            <p className="mb-5 leading-8 text-zinc-400">
              I'm a Bachelor of Computer Applications (BCA) student
              interested in software development, web technologies,
              and application development.
            </p>

            <p className="mb-5 leading-8 text-zinc-400">
              I enjoy exploring new technologies, solving problems,
              and developing practical applications that turn
              ideas into useful digital experiences.
            </p>

            <p className="leading-8 text-zinc-400">
              My current interests include full-stack development,
              Android development, programming, and learning
              modern software technologies.
            </p>
          </div>

          {/* Information cards */}
          <div className="grid grid-cols-2 gap-4">

            <div className="rounded-xl border border-[#303840] bg-[#14191f] p-6">
              <p className="mb-3 text-2xl">🎓</p>
              <h3 className="mb-2 font-semibold text-white">
                Education
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                Bachelor of Computer Applications
              </p>
            </div>

            <div className="rounded-xl border border-[#303840] bg-[#14191f] p-6">
              <p className="mb-3 text-2xl">💻</p>
              <h3 className="mb-2 font-semibold text-white">
                Development
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                Web and Android applications
              </p>
            </div>

            <div className="rounded-xl border border-[#303840] bg-[#14191f] p-6">
              <p className="mb-3 text-2xl">🧠</p>
              <h3 className="mb-2 font-semibold text-white">
                Interests
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                Programming and problem solving
              </p>
            </div>

            <div className="rounded-xl border border-[#303840] bg-[#14191f] p-6">
              <p className="mb-3 text-2xl">🌱</p>
              <h3 className="mb-2 font-semibold text-white">
                Learning
              </h3>
              <p className="text-sm leading-6 text-zinc-400">
                Exploring new technologies
              </p>
            </div>

          </div>
        </div>
      </div>
    </section>
  
  )
}

export default About
