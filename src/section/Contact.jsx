// src/section/Contact.jsx
export default function Contact() {
  return (
    // Mengubah h-screen menjadi min-h-screen agar fleksibel mengikuti isi konten
    <section id="contact" className="min-h-screen flex flex-col justify-between py-20 px-6 md:px-12 bg-[#F9F9F7]">
      
      {/* Konten Utama */}
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12 w-full mt-10">
        
        {/* Sisi Kiri: Form */}
        <div className="w-full md:w-1/2">
          <p className="text-[#E6A23C] font-bold tracking-widest uppercase text-xs mb-1">Inquiry</p>
          <h2 className="text-3xl font-bold text-[#2D4B36] mb-6">Contact Me</h2>
          
          <form action="https://api.web3forms.com/submit" method="POST" className="space-y-4">
            <input type="hidden" name="access_key" value="3338d007-9e07-44fc-8ff9-dd1d372ab223" />
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#2D4B36] text-sm font-medium mb-1">Name</label>
                <input type="text" name="name" required className="w-full p-2 rounded bg-[#2D4B36]/5 border border-[#2D4B36]/10 text-[#2D4B36] text-sm focus:outline-none focus:border-[#E6A23C]" />
              </div>
              <div>
                <label className="block text-[#2D4B36] text-sm font-medium mb-1">Email</label>
                <input type="email" name="email" required className="w-full p-2 rounded bg-[#2D4B36]/5 border border-[#2D4B36]/10 text-[#2D4B36] text-sm focus:outline-none focus:border-[#E6A23C]" />
              </div>
            </div>

            <div>
              <label className="block text-[#2D4B36] text-sm font-medium mb-1">Message</label>
              <textarea name="message" required rows="4" className="w-full p-2 rounded bg-[#2D4B36]/5 border border-[#2D4B36]/10 text-[#2D4B36] text-sm focus:outline-none focus:border-[#E6A23C]"></textarea>
            </div>

            <button type="submit" className="w-full sm:w-auto px-8 py-3 bg-[#2D4B36] text-white font-bold rounded hover:bg-[#E6A23C] transition-all text-sm">
              Send Message
            </button>
          </form>
        </div>

        {/* Sisi Kanan: Foto */}
        <div className="w-full md:w-1/2 flex justify-center">
          <img 
            src="/manda.jpeg" 
            alt="Amanda Aditama Nurani" 
            className="w-40 h-40 md:w-80 md:h-80 rounded-full object-cover shadow-xl"
          />
        </div>
      </div>

      {/* Footer */}
      <div className="w-full text-center text-[#2D4B36]/40 text-[10px] pt-12 pb-6 uppercase tracking-widest">
        © 2026 - Amanda Aditama Nurani
      </div>
    </section>
  );
}