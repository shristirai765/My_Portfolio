import React from 'react'

const Contact = () => {
  return (
     <section id="contact" className="px-6 py-24 md:px-12 lg:px-24">
      <div className="mx-auto max-w-4xl text-center">
        <p className="mb-3 font-mono text-sm text-lime-400">
          05 / GET IN TOUCH
        </p>

        <h2 className="mb-5 font-display text-3xl font-bold md:text-5xl">
          Let's Build Something
          <span className="text-lime-400"> Together.</span>
        </h2>

        <p className="mx-auto mb-9 max-w-xl leading-7 text-zinc-400">
          I'm always interested in learning, collaborating, and working on
          meaningful projects. Feel free to reach out!
        </p>

        <a
          href="mailto:your-email@example.com"
          className="inline-flex items-center gap-2 rounded-lg bg-lime-400 px-7 py-3 font-semibold text-black transition hover:bg-lime-300"
        >
          Say Hello <span>↗</span>
        </a>

        <div className="mt-16 border-t border-white/10 pt-7 text-sm text-zinc-500">
          © {new Date().getFullYear()} · Built with React
        </div>
      </div>
    </section>
  )
}

export default Contact
