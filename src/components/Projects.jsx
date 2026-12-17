import React from 'react'


const projects = [
  {
    number: "01",
    title: "Ecommerce",
    category: "Web Application",
    description:
      "An ecommerce website for mix products i.e beauty, tech, vehicles",
    technologies: ["React", "Node.js", "Express", "MongoDB"],
    icon: "📝",
    live: "https://team-14-client-alvt.onrender.com/",
    github: "https://github.com/shristirai765/team_14_client",
  },
  {
    number: "02",
    title: "MyArtGallery",
    category: "Android Application",
    description:
      "An Android gallery application for organizing artwork and photos with features such as favorites, albums, and image management.",
    technologies: ["Kotlin", "Android Studio", "Room Database"],
    icon: "🎨",
    live: "",
    github: "https://github.com/shristirai765/ArtGallery",
  },
  {
    number: "03",
    title: "MediTrack",
    category: "Android Application",
    description:
      "A medicine reminder and health tracker application for managing medicines, schedules, reminders, and health records.",
    technologies: ["Kotlin", "SQLite", "Android Studio"],
    icon: "💊",
    live: "",
    github: "",
  },
];

const Projects = () => {

  return (
    <section
      id="projects"
      className="scroll-mt-24 border-t border-[#22272e] px-6 py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Heading */}
        <div className="mb-12">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[3px] text-[#A3E635]">
            What I've worked on
          </p>

          <h2 className="font-display text-4xl font-bold text-white md:text-5xl">
            Featured Projects<span className="text-[#A3E635]">.</span>
          </h2>

          <p className="mt-5 max-w-xl leading-7 text-zinc-400">
            A collection of academic and personal projects
            I've worked on while exploring software development.
          </p>
        </div>

        {/* Project cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {projects.map((project) => (
            <article
              key={project.number}
              className="group flex flex-col rounded-xl border border-[#303840] bg-[#14191f] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-[#A3E635]/60"
            >

              {/* Card header */}
              <div className="mb-7 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[#202A32] text-2xl">
                  {project.icon}
                </div>

                <span className="font-mono text-sm text-zinc-500">
                  / {project.number}
                </span>
              </div>

              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#A3E635]">
                {project.category}
              </p>

              <h3 className="mb-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-[#A3E635]">
                {project.title}
              </h3>

              <p className="mb-7 flex-grow text-sm leading-7 text-zinc-400">
                {project.description}
              </p>

              {/* Technologies */}
              <div className="mb-5 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-md border border-[#303840] px-2 py-1 text-xs text-zinc-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between border-t border-[#303840] pt-4">
                <span className="text-xs text-zinc-500">
                  Academic Project
                </span>

                <span className="text-xl font-bold">&lt;/&gt;</span>
                  
              </div>
              
                <div className="flex flex-wrap gap-4 mt-4">
                {project.live && (
                    <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lime-400 hover:underline"
                    >
                    Live Demo ↗
                    </a>
                )}

                {project.github && (
                    <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lime-400 hover:underline"
                    >
                    Source Code ↗
                    </a>
                )}
                </div>


            </article>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Projects
