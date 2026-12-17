import { useState } from 'react'

const Navbar = () => {
    //* useState to remember information
    //* menuOpen-> current value 
    //* setMenuOpen-> function to update value
    // * (false)-> initialize the value
    const [menuOpen, setMenuOpen] = useState(false);

    const links = [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Skills", href: "#skills" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" },
    ];

    return (
        <nav className="relative z-50 mx-auto flex h-20 max-w-6xl items-center justify-between border-b border-[#22272e] px-6">

        <a href="#home" className="font-display text-xl font-bold">
            <span className="text-[#A3E635]">&lt;</span>
            dev.portfolio
            <span className="text-[#A3E635]">/&gt;</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
            <a
                key={link.name}
                href={link.href}
                className="text-sm text-zinc-400 transition-colors hover:text-[#A3E635]"
            >
                {link.name}
            </a>
            ))}
        </div>

        <div className="hidden gap-5 md:ml-8 md:flex">
            <a href="https://github.com/shristirai765" target="_blank" rel="noreferrer"
            className="text-sm text-zinc-400 hover:text-[#A3E635]">
            GitHub
            </a>

            <a href="https://www.linkedin.com/in/shristi-rai-3a2661350/" target="_blank" rel="noreferrer"
            className="text-sm text-zinc-400 hover:text-[#A3E635]">
            LinkedIn
            </a>
        </div>

        <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="text-zinc-300 md:hidden"
        >
            {menuOpen ? "Close" : "Menu"}
        </button>

        {menuOpen && (
            <div className="absolute left-0 top-full flex w-full flex-col gap-5 border-b border-[#303840] bg-[#14191f] p-6 md:hidden">
            {links.map((link) => (
                <a
                key={link.name}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="text-sm text-zinc-300 hover:text-[#A3E635]"
                >
                {link.name}
                </a>
            ))}
            </div>
        )}
        </nav>
    );
}

export default Navbar
