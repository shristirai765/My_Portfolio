import React from 'react'

const Skills = () => {
  const skillGroups = [
    {
      title: "Frontend Development",
      skills: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"],
    },
    {
      title: "Backend Development",
      skills: ["Node.js", "Express.js", "PHP", "Java"],
    },
    {
      title: "Database",
      skills: ["MySQL", "MongoDB", "SQLite", "Room Database"],
    },
    {
      title: "Programming & Tools",
      skills: ["C", "C++", "Kotlin", "Git", "GitHub", "Android Studio"],
    },
  ];

  return (
    <section id="skills" className="px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-6xl">
        <p className="mb-3 font-mono text-sm text-lime-400">
          03 / WHAT I WORK WITH
        </p>

        <h2 className="mb-4 font-display text-3xl font-bold md:text-4xl">
          Technical Skills<span className="text-lime-400">.</span>
        </h2>

        <p className="mb-12 max-w-xl text-zinc-400">
          Technologies and tools I use to build applications and explore new ideas.
        </p>

        <div className="grid gap-5 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-lime-400/40"
            >
              <h3 className="mb-5 text-lg font-semibold text-white">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md border border-white/10 bg-white/5 px-3 py-2 text-sm text-zinc-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>





            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
