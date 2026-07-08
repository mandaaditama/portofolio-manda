// src/section/Hero.jsx
export default function Hero() {
  return (
    <section 
      id="home" 
      className="min-h-screen flex flex-col justify-center items-center px-6 md:px-12 bg-white pt-20"
    >
      {/* Konten Teks */}
      <div className="text-center w-full max-w-6xl">
        {/* Perbaikan: Hapus whitespace-nowrap dan sesuaikan ukuran font */}
        <h1 className="text-4xl md:text-[90px] font-bold leading-tight tracking-tight mb-6 text-[#2D4B36]">
          AMANDA ADITAMA NURANI
        </h1>
        
        {/* Perbaikan: Sesuaikan tracking agar tidak terlalu lebar di HP */}
        <p className="text-lg md:text-2xl uppercase tracking-[0.2em] md:tracking-[0.3em] font-light text-[#2D4B36]/80">
          Web & Software Developer
        </p>
        
        <div className="mt-12">
          <a 
            href="#about" 
            className="border-b-2 border-[#2D4B36] text-[#2D4B36] font-bold pb-1 hover:text-[#E6A23C] hover:border-[#E6A23C] transition-all"
          >
            SCROLL TO EXPLORE
          </a>
        </div>
      </div>
    </section>
  );
}