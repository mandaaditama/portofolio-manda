// src/section/Skills.jsx
export default function Skills() {
  const skills = [
    { category: "Web Development", items: ["HTML", "CSS", "JavaScript", "PHP", "Bootstrap"] },
    { category: "Backend & Database", items: ["Python", "Flask", "Java", "MySQL", "Firebase"] },
    { category: "Mobile Development", items: ["Flutter", "Dart"] }
  ];

  return (
    // Mengubah px-12 menjadi px-6 untuk HP
    <section id="skills" className="py-20 px-6 md:px-12 bg-[#FDFCF8]">
      <h2 className="text-4xl font-bold text-[#2D4B36] mb-12 text-center">Skills</h2>
      
      {/* Grid responsif: 1 kolom di HP, 3 kolom di desktop */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
        {skills.map((skill, index) => (
          <div key={index} className="bg-white p-6 md:p-8 rounded-2xl border border-[#2D4B36]/10 shadow-sm">
            <h3 className="text-xl font-bold text-[#2D4B36] mb-6 border-b border-[#2D4B36]/10 pb-2">
              {skill.category}
            </h3>
            <ul className="space-y-3">
              {skill.items.map((item, i) => (
                <li key={i} className="text-gray-600 font-medium flex items-center">
                  <span className="w-2 h-2 bg-[#E6A23C] rounded-full mr-3 shrink-0"></span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}