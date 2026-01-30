"use client";

import { motion } from "framer-motion";
import {
  MoveRight, ExternalLink, Download,
  User, Briefcase, FolderGit2, Cpu, Award, Mail,
  ChevronRight, Github, Linkedin, GraduationCap, Code2, Terminal, Globe, Layout
} from "lucide-react";
import { portfolioData } from "./data";
import Image from "next/image";
import Carousel from "@/components/Carousel";
import Navbar from "@/components/Navbar";
import TypeWriter from "@/components/TypeWriter";
import SkillBar from "@/components/SkillBar";
import ContactForm from "@/components/ContactForm";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const heroTitles = [
  "Full Stack Developer",
  "AI/ML Enthusiast",
  "Problem Solver",
  "Tech Innovator",
];

export default function Home() {
  return (
    <div className="min-h-screen font-sans bg-background text-foreground selection:bg-primary/20 selection:text-primary overflow-x-hidden">
      <Navbar />

      {/* Centered Modern Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 pb-20 container-width">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] -z-10 animate-float"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-accent/5 rounded-full blur-[100px] -z-10"></div>

        <div className="grid lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Content */}
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="flex flex-col items-start z-10"
          >
            <motion.div variants={fadeInUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card-bg border border-border shadow-sm text-primary text-sm font-bold mb-8 hover:scale-105 transition-transform cursor-default">
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-primary"></span>
              </span>
              <TypeWriter texts={heroTitles} typingSpeed={80} deletingSpeed={40} delayBetweenTexts={2500} />
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-6xl md:text-8xl font-black tracking-tight text-foreground mb-8 leading-[0.9]">
              Hello, I'm <br /> <span className="text-gradient">Jayanth.</span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-xl leading-relaxed font-medium">
              {portfolioData.hero.tagline}
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-wrap gap-4">
              <a href="#projects" className="flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-primary/90 hover:-translate-y-1 transition-all shadow-xl shadow-primary/30">
                View Projects <ChevronRight size={20} />
              </a>
              <a href="#contact" className="flex items-center gap-2 bg-card-bg text-foreground border border-border px-8 py-4 rounded-full font-bold text-lg hover:border-primary/50 hover:text-primary transition-all">
                Contact Me
              </a>
            </motion.div>
          </motion.div>

          {/* Right Visual (Styled Image) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="relative hidden lg:flex items-center justify-center h-full min-h-[600px]"
          >
            <div className="relative w-80 h-80 md:w-96 md:h-96 group">
              <div className="absolute inset-0 bg-gradient-to-tr from-primary to-accent rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-700"></div>
              <div className="relative w-full h-full rounded-full overflow-hidden border-4 border-card-bg shadow-2xl shadow-primary/20">
                <img
                  src="/prof_pass.png"
                  alt="Jayanth Devupalli"
                  className="w-full h-full object-cover object-top hover:scale-110 transition-transform duration-700"
                />
              </div>
              {/* Floating badge 1 */}
              <div className="absolute -right-8 top-20 bg-card-bg p-3 rounded-2xl shadow-xl border border-border flex items-center gap-2 animate-float">
                <Code2 size={24} className="text-primary" />
                <span className="text-sm font-bold text-foreground">Full Stack</span>
              </div>
              {/* Floating badge 2 */}
              <div className="absolute -left-8 bottom-20 bg-card-bg p-3 rounded-2xl shadow-xl border border-border flex items-center gap-2" style={{ animation: 'float 6s ease-in-out infinite 1.5s' }}>
                <Cpu size={24} className="text-accent" />
                <span className="text-sm font-bold text-foreground">AI / ML</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 container-width">
        <div className="relative">
          <div className="absolute -top-20 -left-20 w-72 h-72 bg-primary/5 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -right-20 w-72 h-72 bg-accent/5 rounded-full blur-3xl"></div>

          <div className="relative bg-card-bg rounded-[3rem] p-10 md:p-16 border border-border shadow-xl">
            <div className="flex items-center gap-4 mb-12">
              <div className="p-4 bg-gradient-to-br from-primary to-accent rounded-2xl text-white shadow-lg shadow-primary/30">
                <User size={28} />
              </div>
              <div>
                <h2 className="text-4xl md:text-5xl font-black">About Me</h2>
                <p className="text-muted-foreground font-medium mt-1">Get to know who I am</p>
              </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-12 md:gap-16">
              <div className="space-y-8">
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed">
                  {portfolioData.about.description}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                  {portfolioData.about.stats.map((stat, idx) => (
                    <div key={idx} className="p-5 bg-muted rounded-2xl border border-border hover:shadow-lg hover:scale-105 transition-all duration-300">
                      <div className="text-3xl md:text-4xl font-black text-gradient mb-1">{stat.value}</div>
                      <div className="text-xs font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <h3 className="text-sm font-bold uppercase text-muted-foreground tracking-widest flex items-center gap-2">
                  <GraduationCap size={18} /> Current Education
                </h3>
                <div className="p-8 rounded-3xl bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10 hover:shadow-xl transition-all duration-300">
                  <div className="flex items-start gap-4">
                    <div className="p-4 bg-card-bg rounded-2xl shadow-md text-primary">
                      <GraduationCap size={28} />
                    </div>
                    <div>
                      <div className="text-xl font-bold text-foreground">{portfolioData.education[0].degree}</div>
                      <div className="text-primary font-semibold mt-1">{portfolioData.education[0].school}</div>
                      <div className="inline-block mt-3 px-4 py-1.5 bg-accent/10 text-accent text-sm font-bold rounded-full">{portfolioData.education[0].grade}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 bg-gradient-to-b from-muted to-background">
        <div className="container-width">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary font-bold rounded-full text-sm mb-6">
              <Cpu size={16} /> Technical Expertise
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">My Tech Stack</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Technologies and tools I use to bring ideas to life</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolioData.skills.map((category, idx) => (
              <div key={idx} className="group relative bg-card-bg p-8 rounded-3xl border border-border shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative">
                  <div className="flex items-center gap-4 mb-8">
                    <div className={`p-4 rounded-2xl shadow-lg ${idx === 0 ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white' : idx === 1 ? 'bg-gradient-to-br from-cyan-500 to-cyan-600 text-white' : 'bg-gradient-to-br from-purple-500 to-purple-600 text-white'}`}>
                      {idx === 0 ? <Terminal size={24} /> : idx === 1 ? <Globe size={24} /> : <Cpu size={24} />}
                    </div>
                    <h3 className="text-xl font-bold">{category.category}</h3>
                  </div>
                  <div className="space-y-4">
                    {category.items.map((skill, sIdx) => (
                      <SkillBar
                        key={sIdx}
                        name={skill.name}
                        level={skill.level}
                        color={idx === 0 ? "primary" : idx === 1 ? "accent" : "purple"}
                        delay={sIdx * 0.1}
                      />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Projects Showcase Section */}
      <section id="projects" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted to-background"></div>
        <div className="container-width relative">
          <div className="text-center mb-20">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent font-bold rounded-full text-sm mb-6">
              <FolderGit2 size={16} /> Featured Work
            </div>
            <h2 className="text-4xl md:text-6xl font-black mb-4">Project Showcase</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Explore my latest projects that demonstrate creativity and technical excellence</p>
          </div>

          <div className="space-y-32">
            {portfolioData.projects.map((project, idx) => (
              <div key={idx} className={`flex flex-col lg:flex-row gap-12 lg:gap-16 items-center ${idx % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                {/* Visual Side */}
                <div className="w-full lg:w-3/5 group">
                  <div className="relative aspect-[16/10] bg-card-bg rounded-3xl overflow-hidden border border-border shadow-2xl transition-all duration-700 group-hover:scale-[1.03] group-hover:shadow-primary/20">
                    {project.images ? (
                      <Carousel images={project.images} />
                    ) : (
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-muted to-accent/5 flex items-center justify-center">
                        <div className="text-muted-foreground transform group-hover:scale-110 transition-transform duration-700">
                          <Layout size={80} />
                        </div>
                      </div>
                    )}

                    {/* Floating Tags */}
                    <div className="absolute bottom-6 left-6 flex flex-wrap gap-2 z-10 pointer-events-none">
                      {project.tags.map(tag => (
                        <span key={tag} className="px-4 py-1.5 bg-card-bg/95 backdrop-blur-sm rounded-full text-xs font-bold shadow-lg text-foreground border border-border">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="w-full lg:w-2/5 space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-gradient-to-r from-primary/10 to-accent/10 rounded-full">
                    <span className="text-sm font-bold text-primary">Project {idx + 1 < 10 ? `0${idx + 1}` : idx + 1}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-black leading-tight">{project.title}</h3>
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-4 pt-4">
                    <a href={project.repoLink} target="_blank" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border-2 border-border text-foreground font-bold hover:border-primary hover:text-primary hover:shadow-lg transition-all duration-300">
                      <Github size={18} /> View Code
                    </a>
                    <a href={project.demoLink} target="_blank" className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-primary to-primary/90 text-white font-bold hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-1 transition-all duration-300">
                      <ExternalLink size={18} /> View Demo
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 bg-gradient-to-b from-background to-muted">
        <div className="container-width">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-accent/10 text-accent font-bold rounded-full text-sm mb-6">
              <User size={16} /> What People Say
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Testimonials</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">Feedback from mentors, professors, and peers</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {portfolioData.testimonials.map((testimonial, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="relative bg-card-bg p-8 rounded-3xl border border-border shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="absolute top-6 left-8 text-6xl text-primary/10 font-serif">"</div>
                <div className="relative">
                  <p className="text-muted-foreground leading-relaxed mb-6 italic">
                    "{testimonial.quote}"
                  </p>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                      {testimonial.name.charAt(0)}
                    </div>
                    <div>
                      <div className="font-bold text-foreground">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="py-32 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl"></div>
        </div>
        <div className="container-width relative">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur text-accent font-bold rounded-full text-sm mb-6">
              <Award size={16} /> Achievements
            </div>
            <h2 className="text-4xl md:text-5xl font-black mb-4">Certifications</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">Professional certifications that validate my expertise</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.certifications.map((cert, idx) => (
              <a
                key={idx}
                href={cert.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 hover:border-white/20 transition-all duration-500 cursor-pointer relative overflow-hidden hover:-translate-y-2"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                <div className="relative flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-accent/80 flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-accent/30">
                    <Award size={28} />
                  </div>
                  <h3 className="font-bold text-lg mb-2 group-hover:text-accent transition-colors">{cert.title}</h3>
                  <p className="text-slate-400 text-sm">{cert.issuer}</p>
                  <div className="mt-4 flex items-center gap-1 text-xs text-accent opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>View Certificate</span>
                    <ExternalLink size={12} />
                  </div>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Education & Experience Split */}
      <section id="education" className="py-32 container-width">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-black mb-4">Experience & Education</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">My professional journey and academic background</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
          {/* Experience */}
          <div className="bg-card-bg rounded-3xl p-8 md:p-10 border border-border shadow-lg">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="p-3 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl shadow-lg shadow-blue-500/30"><Briefcase size={24} /></span>
              Experience
            </h3>
            <div className="space-y-8">
              {portfolioData.experience.map((exp, idx) => (
                <div key={idx} className="relative pl-8 border-l-2 border-primary/20 pb-2 hover:border-primary transition-colors">
                  <div className="absolute top-0 left-[-9px] w-4 h-4 rounded-full bg-card-bg border-4 border-primary shadow-md"></div>
                  <div className="mb-3">
                    <h4 className="text-xl font-bold">{exp.role}</h4>
                    <div className="text-primary font-semibold">{exp.company}</div>
                  </div>
                  <p className="text-muted-foreground mb-3 leading-relaxed">{exp.description}</p>
                  <span className="inline-block px-3 py-1 text-xs font-bold uppercase tracking-wider text-muted-foreground bg-muted rounded-full">{exp.period}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div className="bg-card-bg rounded-3xl p-8 md:p-10 border border-border shadow-lg">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <span className="p-3 bg-gradient-to-br from-cyan-500 to-cyan-600 text-white rounded-xl shadow-lg shadow-cyan-500/30"><GraduationCap size={24} /></span>
              Education
            </h3>
            <div className="space-y-6">
              {portfolioData.education.map((edu, idx) => (
                <div key={idx} className="p-6 bg-muted border border-border rounded-2xl hover:shadow-lg hover:border-primary/20 transition-all duration-300">
                  <div className="flex flex-wrap justify-between items-start gap-2 mb-3">
                    <h4 className="font-bold text-lg">{edu.degree}</h4>
                    <span className="text-xs font-bold text-muted-foreground bg-card-bg px-3 py-1.5 rounded-full">{edu.period}</span>
                  </div>
                  <div className="text-primary font-semibold mb-2">{edu.school}</div>
                  <p className="text-sm text-muted-foreground mb-3">{edu.desc}</p>
                  <div className="inline-block px-3 py-1 bg-accent/10 text-accent text-sm font-bold rounded-full">{edu.grade}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background"></div>
        <div className="container-width relative">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left Side - Info */}
            <div className="text-left">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary font-bold rounded-full text-sm mb-8">
                <Mail size={16} /> Get In Touch
              </div>
              <h2 className="text-4xl md:text-6xl font-black mb-6 leading-tight">
                Let's Work <span className="text-gradient">Together</span>
              </h2>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Have a project in mind? Let's discuss how we can bring your ideas to life. I'm always open to new opportunities and collaborations.
              </p>
              <div className="space-y-4 mb-8">
                <a href={`mailto:${portfolioData.contact.email}`} className="flex items-center gap-3 text-foreground hover:text-primary transition-colors">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                    <Mail size={20} className="text-primary" />
                  </div>
                  <span className="font-medium">{portfolioData.contact.email}</span>
                </a>
              </div>
              <div className="flex gap-4">
                {portfolioData.contact.socials.map((social, idx) => (
                  <a key={idx} href={social.href} className="w-12 h-12 flex items-center justify-center rounded-full bg-card-bg border border-border text-muted-foreground hover:border-primary hover:text-primary hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                    <social.icon size={20} />
                  </a>
                ))}
              </div>
            </div>

            {/* Right Side - Form */}
            <div className="bg-card-bg p-8 md:p-10 rounded-3xl border border-border shadow-xl">
              <h3 className="text-2xl font-bold mb-6">Send a Message</h3>
              <ContactForm />
            </div>
          </div>

          <div className="mt-20 pt-8 border-t border-border text-center text-sm text-muted-foreground">
            © 2026 {portfolioData.hero.name}. All rights reserved.
          </div>
        </div>
      </section>
    </div>
  );
}
