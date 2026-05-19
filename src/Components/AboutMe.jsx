import { Briefcase, Code, User } from "lucide-react";
export const AboutMe = () => {
  return (
    <section id="about" className="py-24 px-4 relative">
      {" "}
      <div className="container mx-auto max-w-5xl">
        <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center ">
          About <span className="text-primary"> Me </span>
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center ">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              Passionate Web Developer & Tech Creator
            </h3>
            <p className="text-muted-foreground">
              with over 2 years of experience in crafting modern web
              applications and AI-driven solutions. I specialize in building
              fast, scalable, and user-friendly applications that solve
              real-world problems. My expertise includes React, Node.js, and AI
              technologies, allowing me to create innovative solutions that push
              the boundaries of what's possible on the web.
            </p>
            <p className="text-muted-foreground">
              I'm passionate about learning new technologies and continuously
              improving my skills. I thrive in collaborative environments and
              enjoy working on projects that challenge me to think creatively
              and solve complex problems. Whether it's building a sleek frontend
              interface or developing a robust backend system, I'm dedicated to
              delivering high-quality work that exceeds expectations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4 justify-center">
              <a href="#contact" className="cosmic-button ">
                {" "}
                Get in Touch
              </a>
              <a
                href="#contact"
                className="px-6 py-2 rounded-full border border-primary text-primary 
                hover:bg-primary hover:text-primary/10 
                transition-colors duration-300"
              >
                {" "}
                Download CV
              </a>
            </div>
          </div>
          <div className="grid grid-cols-1 gap-6">
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Code className="h-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Web Development</h4>
                  <p className="text-muted-foreground">
                    creating responsive modern websites and web applications
                    with modern frameworks.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <User className="h-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Machine learning</h4>
                  <p className="text-muted-foreground">
                    developing smart machine learning models and AI solutions
                    that turn complex data into powerful predictions.
                  </p>
                </div>
              </div>
            </div>
            <div className="gradient-border p-6 card-hover">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-full bg-primary/10">
                  <Briefcase className="h-6 text-primary" />
                </div>
                <div className="text-left">
                  <h4 className="font-semibold text-lg">Project Management & Entrepreneurship.</h4>
                  <p className="text-muted-foreground">
                    combining project management and entrepreneurship to
                    transform ideas into scalable solutions.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
