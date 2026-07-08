// src/components/Navbar.jsx
import { useState } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa'; // 1. Import ikon dari react-icons

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 z-50 w-full bg-white shadow-sm py-4 px-6 md:px-12">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <div className="font-bold text-lg tracking-widest uppercase text-[#2D4B36]">
          PORTFOLIO
        </div>

        {/* Tombol Hamburger (Garis 3 / X) */}
        <button 
          className="md:hidden text-[#2D4B36] text-2xl focus:outline-none hover:text-[#E6A23C] transition-colors" 
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
        >
          {/* 2. Ganti teks dengan ikon */}
          {isOpen ? <FaTimes /> : <FaBars />}
        </button>

        {/* Menu Navigasi */}
        <div className={`${
          isOpen ? 'flex' : 'hidden'
        } absolute top-full left-0 w-full bg-white flex-col gap-4 p-6 shadow-lg md:shadow-none md:static md:flex md:flex-row md:gap-8 md:p-0 md:w-auto justify-end text-xs font-semibold uppercase tracking-widest text-[#2D4B36]`}>
          <a href="#home" onClick={() => setIsOpen(false)} className="hover:text-[#E6A23C] transition-colors">Home</a>
          <a href="#about" onClick={() => setIsOpen(false)} className="hover:text-[#E6A23C] transition-colors">About</a>
          <a href="#skills" onClick={() => setIsOpen(false)} className="hover:text-[#E6A23C] transition-colors">Skills</a>
          <a href="#project" onClick={() => setIsOpen(false)} className="hover:text-[#E6A23C] transition-colors">Project</a>
          <a href="#experience" onClick={() => setIsOpen(false)} className="hover:text-[#E6A23C] transition-colors">Experience</a>
          <a href="#certification" onClick={() => setIsOpen(false)} className="hover:text-[#E6A23C] transition-colors">Certification</a>
          <a href="#contact" onClick={() => setIsOpen(false)} className="hover:text-[#E6A23C] transition-colors">Contact</a>
        </div>
      </div>
    </nav>
  );
}