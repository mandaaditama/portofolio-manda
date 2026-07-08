// src/section/Projects.jsx
import { useState } from 'react';

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState("All");

  const projects = [
    { title: "Cipta Rasa Catering", category: "Web Dev", desc: "Website layanan catering yang menampilkan menu tradisional Indonesia.", tags: ["HTML", "CSS", "JS", "PHP"], img: "/layanancatering.png" },
    { title: "Sistem Informasi Apotek", category: "Web Dev", desc: "Sistem manajemen inventaris obat untuk Rumah Sakit Hewan UDB.", tags: ["PHP", "MySQL", "Bootstrap"], img: "/apotekhewan.png" },
    { title: "Aplikasi Makan Apa?", category: "Mobile", desc: "Aplikasi mobile untuk rekomendasi makanan dan kontrol keuangan.", tags: ["Flutter", "Dart", "Firebase"], img: "/makan apa.jpg" },
    { title: "Adopsi Hewan (Java)", category: "Backend", desc: "Sistem pengelolaan data adopsi hewan berbasis desktop.", tags: ["Java", "Swing", "MySQL"], img: "/adopsihewanjava.png" },
    { title: "Adopsi Hewan (Python)", category: "Backend", desc: "Sistem manajemen data adopsi untuk pusat perlindungan hewan.", tags: ["Python", "Tkinter"], img: "/adopsihewanpython.png" }
  ];

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="project" className="py-20 px-6 md:px-12 bg-white">
      <div className="max-w-6xl mx-auto flex flex-col gap-8">
        
        {/* Header & Sidebar Kategori (Responsive) */}
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-6">
          <h2 className="text-3xl font-bold text-[#2D4B36]">My Projects</h2>
          
          {/* Kategori disusun mendatar (flex-row) */}
          <div className="flex flex-wrap gap-4">
            {["All", "Web Dev", "Backend", "Mobile"].map((cat) => (
              <button 
                key={cat} 
                onClick={() => setActiveCategory(cat)}
                className={`${activeCategory === cat ? 'bg-[#E6A23C] text-white' : 'bg-[#F9F9F7] text-[#2D4B36]'} 
                hover:bg-[#E6A23C] hover:text-white font-bold text-xs uppercase tracking-widest px-4 py-2 rounded-full transition-all`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Proyek */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {filteredProjects.map((p, i) => (
            <div key={i} className="bg-[#F9F9F7] rounded-2xl p-4 shadow-sm border border-[#2D4B36]/10 hover:shadow-xl transition-all">
              <img src={p.img} alt={p.title} className="w-full h-48 object-cover rounded-xl mb-4" />
              <h3 className="text-xl font-bold text-[#2D4B36] mb-2">{p.title}</h3>
              <p className="text-sm text-gray-600 mb-4 h-16 overflow-hidden">{p.desc}</p>
              <div className="flex flex-wrap gap-2">
                {p.tags.map((tag, idx) => (
                  <span key={idx} className="bg-white text-[#2D4B36] text-[10px] font-bold px-2 py-1 rounded">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}