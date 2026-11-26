"use client";
import { useState } from "react";
import { HiMenuAlt3, HiX } from "react-icons/hi";
import { navLinks } from "@/data/site";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-cream/90 backdrop-blur border-b border-blush">
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-5 py-4">
        <a href="#home" className="text-xl font-bold text-plum">
          Nafisa<span className="text-orchid">.</span>
        </a>

        <ul className="hidden md:flex gap-8">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="text-plum font-medium hover:text-orchid transition"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <button
          className="md:hidden text-2xl text-plum"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </nav>

      {open && (
        <ul className="md:hidden flex flex-col gap-4 px-5 pb-5 bg-cream border-t border-blush">
          {navLinks.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block text-plum font-medium hover:text-orchid"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}