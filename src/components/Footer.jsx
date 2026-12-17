import React from 'react'

const Footer = () => {
  return (
    <footer className="border-t border-white/10 px-6 py-8 md:px-12 lg:px-24">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 sm:flex-row">

        <a href="#home" className="font-display text-lg font-bold">
          dev<span className="text-lime-400">.</span>portfolio
        </a>

        <div className="flex flex-wrap justify-center gap-6 text-sm text-zinc-400">
          <a href="#about" className="transition hover:text-lime-400">About</a>
          <a href="#skills" className="transition hover:text-lime-400">Skills</a>
          <a href="#projects" className="transition hover:text-lime-400">Projects</a>
          <a href="#contact" className="transition hover:text-lime-400">Contact</a>
        </div>

        <p className="text-xs text-zinc-500">
          © {new Date().getFullYear()} All rights reserved.
        </p>

      </div>
    </footer>
  )
}

export default Footer
