// src/section/Experience.jsx
export default function Experience() {
  const experiences = [
    { title: "IT Support", company: "AHT Computer", period: "2017-2018", desc: "Bertanggung jawab atas instalasi, pemeliharaan hardware, konfigurasi software, serta manajemen inventaris perangkat komputer pelanggan." },
    { title: "Store Staff", company: "Jam Tangan Solo", period: "2024-2025", desc: "Mengelola transaksi penjualan, memelihara stok barang, serta memberikan edukasi mengenai spesifikasi dan perawatan produk kepada pelanggan." },
    { title: "Store Staff", company: "Black Purple Parfume", period: "2026", desc: "Memberikan layanan konsultasi aroma parfum, mengelola ketersediaan stok, dan menjaga estetika display produk di area toko." }
  ];

  const organizations = [
    { 
      title: "Staff Divisi Minat & Bakat", 
      company: "Himpunan Mahasiswa Teknik Informatika", 
      period: "2024-2026", 
      points: ["Berpartisipasi dalam pelaksanaan kegiatan organisasi dan program kerja divisi", "Menjadi MC seminar nasional", "Ketua pelaksana kegiatan mahasiswa"] 
    }
  ];

  const educations = [
    { title: "S-1 Teknik Informatika", company: "Universitas Duta Bangsa Surakarta", period: "2023 - Sekarang" },
    { title: "Teknik Komputer dan Jaringan", company: "SMK Negeri 1 Donorojo", period: "2020 - 2023" }
  ];

  return (
    <section id="experience" className="py-20 px-6 md:px-12 bg-[#FDFCF8]">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-[#2D4B36] mb-12 text-center md:text-left">Experience, Education & Organization</h2>
        
        {/* Mengubah grid agar lebih rapi di HP (1 kolom) dan desktop (3 kolom) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Kolom 1: Experience */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-[#2D4B36] border-b border-[#2D4B36]/20 pb-2">Experience</h3>
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-6 border-l border-[#E6A23C]">
                <div className="absolute -left-[5px] top-1.5 w-2.5 h-2.5 bg-[#E6A23C] rounded-full"></div>
                <span className="text-[10px] font-bold text-[#E6A23C]">{exp.period}</span>
                <h4 className="font-bold text-[#2D4B36]">{exp.title}</h4>
                <p className="text-xs text-gray-500">{exp.company}</p>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">{exp.desc}</p>
              </div>
            ))}
          </div>

          {/* Kolom 2: Organization */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-[#2D4B36] border-b border-[#2D4B36]/20 pb-2">Organization</h3>
            {organizations.map((org, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-[#2D4B36]/10 shadow-sm">
                <h4 className="font-bold text-[#2D4B36]">{org.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{org.company}</p>
                <ul className="text-xs text-gray-600 space-y-2">
                  {org.points.map((point, idx) => (
                    <li key={idx} className="flex items-start">
                      <span className="mr-2">•</span> 
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <span className="inline-block mt-4 text-[10px] font-bold text-[#E6A23C] bg-[#E6A23C]/10 px-2 py-0.5 rounded">{org.period}</span>
              </div>
            ))}
          </div>

          {/* Kolom 3: Education */}
          <div className="space-y-8">
            <h3 className="text-xl font-bold text-[#2D4B36] border-b border-[#2D4B36]/20 pb-2">Education</h3>
            {educations.map((edu, i) => (
              <div key={i} className="bg-white p-5 rounded-xl border border-[#2D4B36]/10 shadow-sm">
                <h4 className="font-bold text-[#2D4B36]">{edu.title}</h4>
                <p className="text-xs text-gray-500 mb-3">{edu.company}</p>
                <span className="inline-block text-[10px] font-bold text-[#2D4B36] bg-gray-200 px-2 py-0.5 rounded">
                  {edu.period}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}