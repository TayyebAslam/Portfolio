"use client"

import React from "react"
import { motion, useInView, AnimatePresence } from "framer-motion"
import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import {
  Code,
  Mail,
  Phone,
  MapPin,
  Github,
  Linkedin,
  Menu,
  X,
  Calendar,
  Award,
  GraduationCap,
  Briefcase,
  User,
  Folder,
  Settings,
  Database,
  Server,
  Palette,
  ChevronRight
} from "lucide-react"

import {
  personalInfo,
  careerObjective,
  workExperience,
  projects,
  skills,
  education,
  certifications,
  achievements
} from "@/lib/portfolio-data"

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

const staggerContainer = {
  initial: {},
  animate: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
}

const slideInLeft = {
  initial: { opacity: 0, x: -60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

const slideInRight = {
  initial: { opacity: 0, x: 60 },
  animate: { opacity: 1, x: 0 },
  transition: { duration: 0.8, ease: "easeOut" },
}

const getSkillIcon = (category: string) => {
  switch (category.toLowerCase()) {
    case 'frontend':
      return Palette
    case 'backend':
      return Server
    case 'databases':
      return Database
    default:
      return Settings
  }
}

export default function PortfolioPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("home")
  
  const heroRef = useRef(null)
  const aboutRef = useRef(null)
  const experienceRef = useRef(null)
  const projectsRef = useRef(null)
  const skillsRef = useRef(null)
  const educationRef = useRef(null)
  const contactRef = useRef(null)
  
  const heroInView = useInView(heroRef, { amount: 0.3 })
  const aboutInView = useInView(aboutRef, { amount: 0.3 })
  const experienceInView = useInView(experienceRef, { amount: 0.3 })
  const projectsInView = useInView(projectsRef, { amount: 0.3 })
  const skillsInView = useInView(skillsRef, { amount: 0.3 })
  const educationInView = useInView(educationRef, { amount: 0.3 })
  const contactInView = useInView(contactRef, { amount: 0.3 })

  useEffect(() => {
    if (heroInView) setActiveSection("home")
    else if (aboutInView) setActiveSection("about")
    else if (experienceInView) setActiveSection("experience")
    else if (projectsInView) setActiveSection("projects")
    else if (skillsInView) setActiveSection("skills")
    else if (educationInView) setActiveSection("education")
    else if (contactInView) setActiveSection("contact")
  }, [heroInView, aboutInView, experienceInView, projectsInView, skillsInView, educationInView, contactInView])

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const navItems = [
    { id: "home", label: "Home", icon: User },
    { id: "about", label: "About", icon: User },
    { id: "experience", label: "Experience", icon: Briefcase },
    { id: "projects", label: "Projects", icon: Folder },
    { id: "skills", label: "Skills", icon: Code },
    { id: "education", label: "Education", icon: GraduationCap },
    { id: "contact", label: "Contact", icon: Mail },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <span className="text-xl font-bold bg-gradient-to-r from-primary to-purple-600 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors duration-200 hover:text-primary ${
                    activeSection === item.id ? "text-primary" : "text-muted-foreground"
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <ThemeToggle />
            </div>

            <div className="md:hidden flex items-center space-x-4">
              <ThemeToggle />
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-foreground hover:text-primary transition-colors"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-background border-t border-border"
            >
              <div className="px-4 py-2 space-y-1">
                {navItems.map((item) => {
                  const IconComponent = item.icon
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 text-left rounded-md transition-colors ${
                        activeSection === item.id
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted"
                      }`}
                    >
                      <IconComponent size={18} />
                      <span>{item.label}</span>
                    </button>
                  )
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" ref={heroRef} className="min-h-screen flex items-center justify-center pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={heroInView ? "animate" : "initial"}
            className="text-center"
          >
            <motion.div variants={fadeInUp} className="mb-8">
              <div className="w-32 h-32 mx-auto mb-6 rounded-full bg-gradient-to-r from-primary to-purple-600 p-1">
                <div className="w-full h-full rounded-full bg-background flex items-center justify-center">
                  <Code size={48} className="text-primary" />
                </div>
              </div>
            </motion.div>
            
            <motion.h1 variants={fadeInUp} className="text-4xl md:text-6xl font-bold mb-6">
              <span className="bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                {personalInfo.name}
              </span>
            </motion.h1>
            
            <motion.p variants={fadeInUp} className="text-xl md:text-2xl text-primary font-semibold mb-8">
              {personalInfo.title}
            </motion.p>
            
            <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
              Transforming ideas into robust, scalable web applications with 2+ years of expertise in 
              full-stack development
            </motion.p>
            
            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                size="lg" 
                onClick={() => scrollToSection("contact")}
                className="bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
              >
                <Mail className="mr-2 h-4 w-4" />
                Get In Touch
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                onClick={() => scrollToSection("projects")}
              >
                <Folder className="mr-2 h-4 w-4" />
                View Projects
              </Button>
            </motion.div>

            <motion.div variants={fadeInUp} className="mt-12 flex justify-center space-x-6">
              <a 
                href={personalInfo.github} 
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <Github size={24} />
              </a>
              <a 
                href={personalInfo.linkedin} 
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                title="LinkedIn Profile"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href={`https://mail.google.com/mail/?view=cm&to=${personalInfo.email}&su=Project Inquiry`} 
                className="text-muted-foreground hover:text-primary transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Send Email"
                title="Send Email"
              >
                <Mail size={24} />
              </a>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" ref={aboutRef} className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={aboutInView ? "animate" : "initial"}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">About Me</h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                Passionate about crafting exceptional digital experiences
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div variants={slideInLeft}>
                <Card className="p-8">
                  <CardContent className="p-0">
                    <h3 className="text-2xl font-bold mb-6 text-primary">Career Objective</h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {careerObjective}
                    </p>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-5 w-5 text-primary" />
                        <span className="text-sm">2+ Years Experience</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-5 w-5 text-primary" />
                        <span className="text-sm">{personalInfo.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Mail className="h-5 w-5 text-primary" />
                        <span className="text-sm">{personalInfo.email}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Phone className="h-5 w-5 text-primary" />
                        <span className="text-sm">{personalInfo.phone}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={slideInRight}>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <Card className="p-6 text-center">
                      <div className="text-3xl font-bold text-primary mb-2">2+</div>
                      <div className="text-sm text-muted-foreground">Years Experience</div>
                    </Card>
                    <Card className="p-6 text-center">
                      <div className="text-3xl font-bold text-primary mb-2">{projects.length}</div>
                      <div className="text-sm text-muted-foreground">Projects Completed</div>
                    </Card>
                  </div>
                  
                  <Card className="p-6">
                    <h4 className="font-semibold mb-4 flex items-center">
                      <Award className="mr-2 h-5 w-5 text-primary" />
                      Latest Achievement
                    </h4>
                    <div className="space-y-2">
                      <p className="font-medium">{achievements[0].title}</p>
                      <p className="text-sm text-muted-foreground">{achievements[0].organization} • {achievements[0].year}</p>
                      <p className="text-sm">{achievements[0].description}</p>
                    </div>
                  </Card>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" ref={experienceRef} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={experienceInView ? "animate" : "initial"}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Work Experience</h2>
              <p className="text-lg text-muted-foreground">Professional journey and expertise</p>
            </motion.div>

            <motion.div variants={fadeInUp} className="max-w-4xl mx-auto">
              {workExperience.map((job, index) => (
                <Card key={index} className="mb-8">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <CardTitle className="text-xl font-bold text-primary">
                          {job.position}
                        </CardTitle>
                        <p className="text-lg font-semibold mt-1">{job.company}</p>
                      </div>
                      <div className="mt-2 md:mt-0 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-4">
                          <span className="flex items-center">
                            <Calendar className="mr-1 h-4 w-4" />
                            {job.duration}
                          </span>
                          <span className="flex items-center">
                            <MapPin className="mr-1 h-4 w-4" />
                            {job.location}
                          </span>
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <h4 className="font-semibold text-foreground">Key Responsibilities:</h4>
                      <ul className="space-y-2">
                        {job.responsibilities.map((responsibility, idx) => (
                          <li key={idx} className="flex items-start space-x-2">
                            <ChevronRight className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-muted-foreground">{responsibility}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" ref={projectsRef} className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={projectsInView ? "animate" : "initial"}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured Projects</h2>
              <p className="text-lg text-muted-foreground">Showcasing my development expertise</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {projects.map((project, index) => (
                <motion.div
                  key={index}
                  variants={fadeInUp}
                  whileHover={{ y: -5 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow duration-300">
                    <CardHeader>
                      <CardTitle className="text-lg font-bold text-primary flex items-center">
                        <Folder className="mr-2 h-5 w-5" />
                        {project.name}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-1">
                      <p className="text-muted-foreground mb-4">{project.description}</p>
                      
                      <div className="space-y-4">
                        <div>
                          <h4 className="font-semibold mb-2">Technologies:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge key={techIndex} variant="secondary" className="text-xs">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                        
                        {project.features && (
                          <div>
                            <h4 className="font-semibold mb-2">Key Features:</h4>
                            <ul className="space-y-1">
                              {project.features.map((feature, featureIndex) => (
                                <li key={featureIndex} className="text-sm text-muted-foreground flex items-start">
                                  <ChevronRight className="h-3 w-3 mt-1 mr-1 flex-shrink-0" />
                                  {feature}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" ref={skillsRef} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={skillsInView ? "animate" : "initial"}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical Skills</h2>
              <p className="text-lg text-muted-foreground">Technologies and tools I work with</p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {skills.map((skillGroup, index) => {
                const IconComponent = getSkillIcon(skillGroup.category)
                return (
                  <motion.div
                    key={index}
                    variants={fadeInUp}
                    whileHover={{ scale: 1.05 }}
                    transition={{ type: "spring", stiffness: 300 }}
                  >
                    <Card className="h-full">
                      <CardHeader className="text-center">
                        <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-primary/10 flex items-center justify-center">
                          <IconComponent className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle className="text-lg font-bold">{skillGroup.category}</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-2">
                          {skillGroup.items.map((skill, skillIndex) => (
                            <div
                              key={skillIndex}
                              className="flex items-center space-x-2 p-2 rounded-md hover:bg-muted/50 transition-colors"
                            >
                              <div className="w-2 h-2 rounded-full bg-primary"></div>
                              <span className="text-sm">{skill}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                )
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Education & Certifications Section */}
      <section id="education" ref={educationRef} className="py-20 bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={educationInView ? "animate" : "initial"}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Education & Certifications</h2>
              <p className="text-lg text-muted-foreground">Academic background and professional development</p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12">
              <motion.div variants={slideInLeft}>
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <GraduationCap className="mr-2 h-6 w-6 text-primary" />
                  Education
                </h3>
                <div className="space-y-6">
                  {education.map((edu, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <h4 className="font-bold text-primary mb-2">{edu.degree}</h4>
                        <p className="font-semibold">{edu.institution}</p>
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-sm text-muted-foreground">{edu.year}</span>
                          {edu.grade && (
                            <Badge variant="outline">{edu.grade}</Badge>
                          )}
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>

              <motion.div variants={slideInRight}>
                <h3 className="text-2xl font-bold mb-6 flex items-center">
                  <Award className="mr-2 h-6 w-6 text-primary" />
                  Certifications & Achievements
                </h3>
                <div className="space-y-6">
                  {certifications.map((cert, index) => (
                    <Card key={index}>
                      <CardContent className="p-6">
                        <h4 className="font-bold text-primary mb-2">{cert.name}</h4>
                        <p className="font-semibold">{cert.issuer}</p>
                        <span className="text-sm text-muted-foreground">{cert.year}</span>
                      </CardContent>
                    </Card>
                  ))}
                  
                  {achievements.map((achievement, index) => (
                    <Card key={index} className="border-primary/20">
                      <CardContent className="p-6">
                        <h4 className="font-bold text-primary mb-2">{achievement.title}</h4>
                        <p className="font-semibold">{achievement.organization}</p>
                        <p className="text-sm text-muted-foreground mt-2">{achievement.description}</p>
                        <span className="text-sm text-muted-foreground">{achievement.year}</span>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" ref={contactRef} className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate={contactInView ? "animate" : "initial"}
          >
            <motion.div variants={fadeInUp} className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
              <p className="text-lg text-muted-foreground">
                Let's discuss your next project or opportunity
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">
              <motion.div variants={slideInLeft}>
                <Card className="p-8">
                  <CardContent className="p-0">
                    <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
                    <div className="space-y-4">
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Mail className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">Email</p>
                          <a 
                            href={`https://mail.google.com/mail/?view=cm&to=${personalInfo.email}&su=Project Inquiry`}
                            className="text-muted-foreground hover:text-primary transition-colors"
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            {personalInfo.email}
                          </a>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <Phone className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">Phone</p>
                          <a 
                            href={`tel:${personalInfo.phone}`}
                            className="text-muted-foreground hover:text-primary transition-colors"
                          >
                            {personalInfo.phone}
                          </a>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                          <MapPin className="h-6 w-6 text-primary" />
                        </div>
                        <div>
                          <p className="font-semibold">Location</p>
                          <p className="text-muted-foreground">{personalInfo.location}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8">
                      <h4 className="font-semibold mb-4">Connect with me</h4>
                      <div className="flex space-x-4">
                        <a 
                          href={personalInfo.github} 
                          className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="GitHub Profile"
                          title="GitHub Profile"
                        >
                          <Github className="h-5 w-5 text-primary" />
                        </a>
                        <a 
                          href={personalInfo.linkedin} 
                          className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors"
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="LinkedIn Profile"
                          title="LinkedIn Profile"
                        >
                          <Linkedin className="h-5 w-5 text-primary" />
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>

              <motion.div variants={slideInRight}>
                <Card className="p-8">
                  <CardContent className="p-0">
                    <h3 className="text-2xl font-bold mb-6">Let's Work Together</h3>
                    <p className="text-muted-foreground mb-6">
                      I'm always interested in new opportunities and exciting projects. 
                      Whether you have a question or just want to say hi, feel free to reach out!
                    </p>
                    
                    <div className="space-y-4">
                      <Button 
                        className="w-full bg-gradient-to-r from-primary to-purple-600 hover:from-primary/90 hover:to-purple-600/90"
                        onClick={() => window.open(`https://mail.google.com/mail/?view=cm&to=${personalInfo.email}&su=Project Inquiry`, '_blank')}
                      >
                        <Mail className="mr-2 h-4 w-4" />
                        Send Email
                      </Button>
                      
                      <Button 
                        variant="outline" 
                        className="w-full"
                        onClick={() => window.open(`tel:${personalInfo.phone}`, '_blank')}
                      >
                        <Phone className="mr-2 h-4 w-4" />
                        Call Now
                      </Button>
                    </div>

                    <div className="mt-8 p-4 bg-muted/50 rounded-lg">
                      <h4 className="font-semibold mb-2">Availability</h4>
                      <p className="text-sm text-muted-foreground">
                        Currently available for freelance projects and full-time opportunities. 
                        Response time: Within 24 hours.
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-border bg-muted/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-muted-foreground">
              © 2024 {personalInfo.name}. Built with Next.js and Tailwind CSS.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}