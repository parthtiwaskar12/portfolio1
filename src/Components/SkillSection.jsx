import React, { useState } from "react";
const skills = [
  { name: "HTML", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "React", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },

  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },

  { name: "MongoDB", category: "database" },
  { name: "PostgreSQL", category: "database" },
  { name: "Firebase", category: "database" },

  { name: "Python", category: "ai-ml" },
  { name: "NumPy", category: "ai-ml" },
  { name: "Pandas", category: "ai-ml" },
  { name: "Scikit-learn", category: "ai-ml" },
  { name: "TensorFlow", category: "ai-ml" },
  { name: "PyTorch", category: "ai-ml" },

  { name: "Git & GitHub", category: "tools" },
  { name: "VS Code", category: "tools" },
];

export const SkillSection = () => {
  const [activeCategory, setActiveCategory] = useState("all");

  // build unique categories (including "all")
  const categories = [
    "all",
    ...Array.from(new Set(skills.map((s) => s.category))),
  ];

  // helper to display nicer labels
  const labelFor = (cat) => {
    if (cat === "all") return "All";
    if (cat === "ai-ml") return "AI/ML";
    return cat.charAt(0).toUpperCase() + cat.slice(1);
  };

  const visibleSkills = skills.filter(
    (s) => activeCategory === "all" || s.category === activeCategory,
  );

  return (
    <section id="skills" className="py-24 px-4 bg-secondary/30">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
          My <span className="text-primary">Skills</span>
        </h2>
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={
                "px-5 py-2 rounded-full border transition-colors duration-300 capitalize " +
                (activeCategory === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground hover:bg-secondary")
              }
            >
              {labelFor(category)}
            </button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleSkills.map((skill, index) => (
            <div
              key={index}
              className="relative rounded-2xl p-0.5 overflow-hidden group"
            >
              {/* Animated RGB Border */}
              <div className="absolute inset-0 rounded-2xl animated-border opacity-90" />

              {/* Glow Effect */}
              <div className="absolute inset-0 rounded-2xl blur-md animated-border opacity-40 group-hover:opacity-80 transition duration-500" />

              {/* Card Content */}
              <div className="relative bg-[#050816] rounded-2xl p-8 h-full z-10">
                <h3 className="text-3xl font-bold text-white mb-3">
                  {skill.name}
                </h3>

                <p className="text-gray-400 text-lg capitalize">
                  {skill.category}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
