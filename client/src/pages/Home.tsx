import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Instagram, ExternalLink, Code2, BarChart3, Zap } from "lucide-react";
import { useState, useEffect, useRef } from "react";

/**
 * Design Philosophy: Modern Tech Professional
 * - Dark slate background with cyan/purple accents
 * - Asymmetric layouts with strategic breathing room
 * - Smooth animations and interactive elements
 * - Typography: Poppins for headings, Inter for body, Fira Code for tech
 */

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());

  const sectionRefs = useRef<{ [key: string]: HTMLElement | null }>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -100px 0px' }
    );

    Object.values(sectionRefs.current).forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  const skills = {
    "Data & Analytics": ["Python", "Power BI", "Excel", "Data Visualization"],
    "Web Development": ["Next.js", "React", "TypeScript", "Tailwind CSS", "HTML5", "CSS3", "JavaScript"],
    "Other": ["C++", "Framer Motion"],
  };

  const projects = [
    {
      id: 1,
      title: "Data Analysis Project",
      description: "Comprehensive data analysis project demonstrating proficiency in Python, Power BI, and Excel. Involves data cleaning, exploratory data analysis, and visualization to derive actionable insights from real-world datasets.",
      tags: ["Python", "Power BI", "Excel", "Visualization"],
      link: "https://github.com/motahan-maker",
      icon: BarChart3,
    },
    {
      id: 2,
      title: "Portfolio Website",
      description: "Personal portfolio website built with Next.js and Tailwind CSS, featuring dark/light mode, smooth animations with Framer Motion, and full mobile responsiveness.",
      tags: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
      link: "https://github.com/motahan-maker/premium-portfolio",
      icon: Code2,
    },
    {
      id: 3,
      title: "Airline Management System",
      description: "Python-based airline management system showcasing backend development and database design capabilities.",
      tags: ["Python", "Backend"],
      link: "https://github.com/motahan-maker/airline",
      icon: Zap,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground animate-page-load">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border">
        <div className="container flex items-center justify-between h-16">
          <a href="#" className="text-2xl font-bold gradient-text">
            Mohamed
          </a>
          <div className="hidden md:flex gap-8">
            <a href="#about" className="text-sm hover:text-accent transition-colors">About</a>
            <a href="#skills" className="text-sm hover:text-accent transition-colors">Skills</a>
            <a href="#projects" className="text-sm hover:text-accent transition-colors">Projects</a>
            <a href="#contact" className="text-sm hover:text-accent transition-colors">Contact</a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        id="hero"
        ref={(el) => { sectionRefs.current.hero = el; }}
        className={`relative overflow-hidden pt-20 pb-32 md:pt-32 md:pb-48 ${visibleSections.has('hero') ? 'animate-in' : ''}`}
      >
        {/* Background image */}
        <div 
          className="absolute inset-0 z-0"
          style={{
            backgroundImage: "url('/images/hero-bg.png')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/0 via-background/50 to-background z-1" />
        
        <div className="container relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left content */}
            <div className="space-y-8 animate-fade-in">
              <div className="space-y-4">
                <p className="text-accent text-lg font-semibold tracking-wide">Welcome to my portfolio</p>
                <h1 className="text-5xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-white via-white to-accent bg-clip-text text-transparent">
                  Mohamed Abdel Salam
                </h1>
                <p className="text-xl text-muted-foreground font-medium">
                  Data Science Student & Aspiring Data Analyst
                </p>
              </div>
              
              <p className="text-lg text-muted-foreground leading-relaxed max-w-md">
                Specialized in data science at the College of Artificial Intelligence, Menoufia University. 
                Passionate about transforming data into actionable insights and building modern web applications.
              </p>
              
              <div className="flex gap-4 pt-4 flex-wrap">
                <Button
                  className="bg-accent hover:bg-accent/90 text-accent-foreground shadow-lg hover:shadow-xl hover:shadow-accent/50 transition-all duration-300 hover-lift animate-rotate-in"
                  size="lg"
                >
                  Download CV
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="border-accent text-accent hover:bg-accent/10 hover:scale-105 transition-all duration-300 hover-glow animate-bounce-in"
                >
                  Get in Touch
                </Button>
              </div>

              {/* Social links */}
              <div className="flex gap-3 pt-4 flex-wrap">
                <a
                  href="https://github.com/motahan-maker"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-card hover:bg-accent/20 hover:scale-110 transition-all duration-300 hover-lift animate-stagger-1 will-change-transform"
                  title="GitHub"
                >
                  <Github className="w-5 h-5 text-accent" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mohamed-abdelsalam16"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-card hover:bg-accent/20 hover:scale-110 transition-all duration-300 hover-lift animate-stagger-2 will-change-transform"
                  title="LinkedIn"
                >
                  <Linkedin className="w-5 h-5 text-accent" />
                </a>
                <a
                  href="https://www.instagram.com/eltahan_77"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-lg bg-card hover:bg-accent/20 hover:scale-110 transition-all duration-300 hover-lift animate-stagger-3 will-change-transform"
                  title="Instagram"
                >
                  <Instagram className="w-5 h-5 text-accent" />
                </a>
              <a
                href="tel:+201018172606"
                className="p-3 rounded-lg bg-card hover:bg-accent/20 transition-colors hover-lift animate-stagger-4 will-change-transform"
                title="Phone"
              >
                <svg className="w-5 h-5 text-accent" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
              </a>
              <a
                href="mailto:stemsecondry@gmail.com"
                className="p-3 rounded-lg bg-card hover:bg-accent/20 transition-colors hover-lift animate-stagger-5 will-change-transform"
                title="Email"
              >
                <Mail className="w-5 h-5 text-accent" />
              </a>
              </div>
            </div>

            {/* Right - Profile image */}
            <div className="relative hidden md:block">
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden">
                {/* Gradient border effect */}
                <div className="absolute inset-0 bg-gradient-to-br from-accent via-purple-500 to-accent rounded-2xl p-1 z-0">
                  <div className="w-full h-full bg-background rounded-2xl" />
                </div>
                
                {/* Image */}
                <img 
                  src="/images/profile.jpg" 
                  alt="Mohamed Abdelsalam" 
                  className="absolute inset-1 w-[calc(100%-8px)] h-[calc(100%-8px)] object-cover rounded-xl"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        ref={(el) => { sectionRefs.current.about = el; }}
        className={`py-20 md:py-32 border-t border-border ${visibleSections.has('about') ? 'animate-in' : ''}`}
      >
        <div className="container">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <div className="space-y-6 animate-fade-in">
                <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">About Me</h2>
              <div className="space-y-4 text-muted-foreground">
                <p>
                  I'm a Data Science student at the College of Artificial Intelligence, Menoufia University, 
                  with a passion for extracting meaningful insights from data and building elegant digital solutions.
                </p>
                <p>
                  My journey combines academic excellence with practical experience in data analysis, visualization, 
                  and web development. I'm driven by the challenge of solving complex problems through data-driven approaches.
                </p>
                <p>
                  Located in Kafr Elsheikh, Egypt, I'm actively seeking opportunities to apply my skills in 
                  data science and contribute to innovative projects.
                </p>
              </div>
            </div>
                      <div className="grid md:grid-cols-2 gap-6">
              <div className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:scale-105">
                <div className="text-3xl font-bold text-accent mb-2">5+</div>
                <p className="text-sm text-muted-foreground">Projects Completed</p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:scale-105">
                <div className="text-3xl font-bold text-accent mb-2">10+</div>
                <p className="text-sm text-muted-foreground">Skills Mastered</p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:scale-105">
                <div className="text-3xl font-bold text-accent mb-2">100%</div>
                <p className="text-sm text-muted-foreground">Dedication</p>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:shadow-lg hover:shadow-accent/20 transition-all duration-300 transform hover:scale-105">
                <div className="text-3xl font-bold text-accent mb-2">AI</div>
                <p className="text-sm text-muted-foreground">Focus Area</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section
        id="skills"
        ref={(el) => { sectionRefs.current.skills = el; }}
        className={`py-20 md:py-32 border-t border-border ${visibleSections.has('skills') ? 'animate-in' : ''}`}
      >
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">Skills & Expertise</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {Object.entries(skills).map(([category, skillList], categoryIndex) => (
              <div key={category} className={`space-y-4 animate-stagger-${categoryIndex + 1} will-change-transform`}>
                <h3 className="text-xl font-semibold text-accent">{category}</h3>
                <div className="flex flex-wrap gap-2">
                  {skillList.map((skill, skillIndex) => (
                    <span
                      key={skill}
                      className={`px-4 py-2 rounded-full bg-card border border-border text-sm hover:border-accent hover:bg-accent/10 transition-all cursor-default hover-lift animate-stagger-${Math.min(skillIndex + categoryIndex + 2, 8)} will-change-transform`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 md:py-32 border-t border-border">
        <div className="container">
          <h2 className="text-4xl md:text-5xl font-bold mb-16 bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">Featured Projects</h2>
          
          <div className="space-y-8">
            {projects.map((project, index) => {
              const animationDelay = `${index * 100}ms`;
              const IconComponent = project.icon;
              return (
                <div 
                  key={project.id}
                  className={`group p-8 rounded-xl border border-border hover:border-accent transition-all duration-300 animate-slide-in-up ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  style={{ animationDelay }}
                  onMouseEnter={() => setHoveredProject(project.id)}
                  onMouseLeave={() => setHoveredProject(null)}
                >
                  <div className="flex-1 space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded-lg bg-accent/10">
                        <IconComponent className="w-6 h-6 text-accent" />
                      </div>
                      <h3 className="text-2xl font-bold">{project.title}</h3>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {project.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 pt-4">
                      {project.tags.map((tag) => (
                        <span 
                          key={tag}
                          className="px-3 py-1 rounded-full bg-accent/10 text-accent text-xs font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    <div className="pt-4">
                      <a 
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-accent hover:gap-3 transition-all"
                      >
                        View Project
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section
        id="contact"
        ref={(el) => { sectionRefs.current.contact = el; }}
        className={`py-20 md:py-32 border-t border-border ${visibleSections.has('contact') ? 'animate-in' : ''}`}
      >
        <div className="container max-w-2xl">
          <div className="text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white to-accent bg-clip-text text-transparent">Let's Connect</h2>
            <p className="text-lg text-muted-foreground">
              I'm always interested in hearing about new projects and opportunities. 
              Feel free to reach out through any of the channels below.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6 pt-8">
              <a
                href="tel:+201018172606"
                className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all group hover-lift animate-stagger-1 will-change-transform"
              >
                <div className="w-8 h-8 text-accent mb-3 mx-auto group-hover:scale-110 transition-transform flex items-center justify-center animate-float">
                  <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
                </div>
                <p className="font-semibold mb-1">Phone</p>
                <p className="text-sm text-muted-foreground">+201018172606</p>
              </a>

              <a
                href="mailto:stemsecondry@gmail.com"
                className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all group hover-lift animate-stagger-2 will-change-transform"
              >
                <Mail className="w-8 h-8 text-accent mb-3 mx-auto group-hover:scale-110 transition-transform animate-float" />
                <p className="font-semibold mb-1">Email</p>
                <p className="text-sm text-muted-foreground">stemsecondry@gmail.com</p>
              </a>

              <a
                href="https://www.linkedin.com/in/mohamed-abdelsalam16"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all group hover-lift animate-stagger-3 will-change-transform"
              >
                <Linkedin className="w-8 h-8 text-accent mb-3 mx-auto group-hover:scale-110 transition-transform animate-float" />
                <p className="font-semibold mb-1">LinkedIn</p>
                <p className="text-sm text-muted-foreground">Mohamed Abdelsalam</p>
              </a>

              <a
                href="https://github.com/motahan-maker"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all group hover-lift animate-stagger-4 will-change-transform"
              >
                <Github className="w-8 h-8 text-accent mb-3 mx-auto group-hover:scale-110 transition-transform animate-float" />
                <p className="font-semibold mb-1">GitHub</p>
                <p className="text-sm text-muted-foreground">motahan-maker</p>
              </a>

              <a
                href="https://www.instagram.com/eltahan_77"
                target="_blank"
                rel="noopener noreferrer"
                className="p-6 rounded-xl bg-card border border-border hover:border-accent hover:bg-accent/5 transition-all group hover-lift animate-stagger-5 will-change-transform"
              >
                <Instagram className="w-8 h-8 text-accent mb-3 mx-auto group-hover:scale-110 transition-transform animate-float" />
                <p className="font-semibold mb-1">Instagram</p>
                <p className="text-sm text-muted-foreground">@eltahan_77</p>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer
        id="footer"
        ref={(el) => { sectionRefs.current.footer = el; }}
        className={`border-t border-border py-8 bg-card/50 ${visibleSections.has('footer') ? 'animate-in' : ''}`}
      >
        <div className="container text-center text-sm text-muted-foreground">
          <p>© 2025 Mohamed Abdelsalam. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
