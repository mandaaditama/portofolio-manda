// src/section/Certification.jsx
import { PhotoProvider, PhotoView } from 'react-photo-view';
import 'react-photo-view/dist/react-photo-view.css';

export default function Certification() {
  const certs = [
    { title: "Coding Camp Front End", image: "/Sertifikat Coding Camp Front End.jpg" },
    { title: "Coding Camp Golang", image: "/Sertifikat Coding Camp Golang.jpg" },
    { title: "Webinar AI Untuk Programmer", image: "/WEBINAR AI UNTUK PROGRAMMER.jpg" },
    { title: "Sibarmati 4", image: "/SERTIFIKAT SIBARMATI 4.jpg" },
    { title: "Sibarmati 5", image: "/SERTIFIKAT SIBARMATI 5.jpg" }
  ];

  return (
    // Mengubah px-12 menjadi px-6 untuk konsistensi di mobile
    <section id="certification" className="py-20 px-6 md:px-12 bg-white">
      <h2 className="text-3xl md:text-4xl font-bold text-[#2D4B36] mb-12 text-center">Certifications</h2>
      
      <PhotoProvider>
        {/* Menggunakan grid yang lebih fleksibel untuk berbagai ukuran layar */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {certs.map((cert, index) => (
            <div key={index} className="bg-[#FDFCF8] p-4 rounded-2xl border border-[#2D4B36]/20 hover:shadow-lg transition-all">
              <PhotoView src={cert.image}>
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-48 md:h-64 object-contain rounded-lg cursor-pointer hover:opacity-90 transition" 
                />
              </PhotoView>
              <h3 className="text-sm md:text-md font-bold text-[#2D4B36] mt-4 text-center">{cert.title}</h3>
            </div>
          ))}
        </div>
      </PhotoProvider>
    </section>
  );
}