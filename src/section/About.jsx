// src/section/About.jsx
import { FaInstagram, FaLinkedin, FaGithub, FaFileAlt } from 'react-icons/fa';

export default function About() {
  return (
    <section id="about" className="py-20 px-6 md:px-12 bg-white flex justify-center">
      <div className="max-w-6xl flex flex-col md:flex-row items-center gap-12 md:gap-16">
        
        {/* Foto Profil */}
        <div className="w-full md:w-1/3">
          <img 
            src="/mandaa.jpeg" 
            alt="Amanda Aditama Nurani" 
            className="w-full h-auto rounded-lg shadow-2xl object-cover"
          />
        </div>

        {/* Deskripsi Profil */}
        <div className="w-full md:w-2/3">
          <h2 className="text-4xl font-bold text-[#2D4B36] mb-6">Hi! I'm Manda.</h2>
          
          <p className="text-xl text-gray-700 leading-relaxed italic mb-6">
            "An Informatics Engineering student with a deep passion for web development and creating efficient digital solutions."
          </p>
          
          <p className="text-lg text-gray-600 leading-relaxed mb-6">
            Saya Amanda Aditama Nurani, mahasiswa aktif S-1 Teknik Informatika di Universitas Duta Bangsa Surakarta. Saya memiliki fokus besar dalam pengembangan website yang dinamis dan fungsional, didukung dengan kemampuan komunikasi serta kerja sama tim yang terasah melalui berbagai pengalaman organisasi.
          </p>

          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            Saya terbiasa bekerja secara disiplin, teliti, dan bertanggung jawab. Dengan adaptabilitas yang cepat, saya terus mengasah kemampuan teknis untuk memberikan kontribusi profesional dalam membangun solusi berbasis web yang inovatif.
          </p>

          {/* Sosial Media & CV */}
          <div className="flex flex-wrap gap-6 text-[#2D4B36]">
            <a href="https://www.instagram.com/mandaaadn" target="_blank" rel="noreferrer" className="hover:text-[#E6A23C] transition-all text-2xl">
              <FaInstagram />
            </a>
            <a href="https://linkedin.com/in/amanda-aditama-nurani21" target="_blank" rel="noreferrer" className="hover:text-[#E6A23C] transition-all text-2xl">
              <FaLinkedin />
            </a>
            <a href="https://github.com/mandaaditama" target="_blank" rel="noreferrer" className="hover:text-[#E6A23C] transition-all text-2xl">
              <FaGithub />
            </a>
            <a href="/cv-anda.pdf" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:text-[#E6A23C] transition-all text-lg font-bold uppercase tracking-widest">
              <FaFileAlt /> <span>Download CV</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}