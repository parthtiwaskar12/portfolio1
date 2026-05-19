import { ExternalLink } from "lucide-react";

const Projectsdata = [
  {
    id: 1,
    title: "AI-powered medical training platform",
    description:
      "A web application that provides AI-driven medical virtual patients, offering symptom analysis, health simulation, and virtual patients.A web application that provides AI-driven medical virtual patients, offering symptom analysis, health simulation, and virtual patients.",
    image: "projects/project1.png",
    tags: ["react", "nodejs", "ai", "tailwind", "express", "postgresql"],
    demoUrl: "#",
    githubUrl: "https://github.com/parthtiwaskar/DOCTORS_AI",
  },
  {
    id: 2,
    title: "AI-powered medical assistance platform",
    description:
      "An AI-powered medical assistance platform that provides intelligent health guidance through specialized AI personas such as pediatrics, gynecology, cardiology, and general medicine. Each persona operates with carefully engineered system prompts to deliver focused symptom analysis, medical insights, ",
    image: "projects/project2.png",
    tags: ["react", "nodejs", "ai", "tailwind", "express", "postgresql"],
    demoUrl: "#",
    githubUrl: "https://github.com/parthtiwaskar/DOCTORS_AI",
  },
  {
    id: 3,
    title: "AI-assisted mentor coding platform",
    description:
      "An AI-powered gamified EdTech platform where virtual mentors guide users in learning modern technologies. It provides personalized learning paths, real-time AI assistance, coding challenges, and achievement-based progression to create an engaging and interactive learning experience.",
    image: "projects/project3.png",
    tags: ["react", "nodejs", "ai", "tailwind", "express", "postgresql"],
    demoUrl: "#",
    githubUrl: "https://github.com/parthtiwaskar/DOCTORS_AI",
  },
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 px-4 relative">
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-center">
          Featured <span className="text-primary">Projects</span>
        </h2>

        <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
          Here are some of the projects I've worked on showcasing my skills in
          web development and AI-driven solutions.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Projectsdata.map((project) => (
            <div
              key={project.id}
              className="group bg-card rounded-lg overflow-hidden shadow-xl card-hover"
            >
              <div className="h-48 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>

              <div className="p-4">
                <h3 className="text-lg font-semibold">{project.title}</h3>
                {/* <p className="text-sm text-muted-foreground mt-2">
                  {project.description}
                </p> */}
              </div>
              <div className="p-6">
                    <div className="flex flex-wrap gap-2 mb-4">
                         {project.tags.map((tag) => (  
                              <span className="px-2 py-1 text-xs font-medium border rounded-full bg-primary/20 text-secondary-foreground"> 
                                   {tag}
                              </span>
                              
                              
                              ))}                   
                         <div/>
                    </div>
                    <h3 className="text-xl font-semibold mb-1">
                        {project.title} 
                    </h3>
                    <p className="text-muted-foreground text-sm mb-4"> {project.description}</p>
                    <div className="flex justify-between items-center">
                         <div className="flex spacee-x-3">
                              <a><ExternalLink/> </a>

                         </div>

                    </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
