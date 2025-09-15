export interface PersonalInfo {
  name: string;
  title: string;
  email: string;
  phone: string;
  location: string;
  github?: string;
  linkedin?: string;
}

export interface WorkExperience {
  company: string;
  position: string;
  duration: string;
  location: string;
  responsibilities: string[];
}

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  features?: string[];
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Education {
  degree: string;
  institution: string;
  year: string;
  grade?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface Achievement {
  title: string;
  organization: string;
  description: string;
  year: string;
}

export const personalInfo: PersonalInfo = {
  name: "Tayyeb Aslam",
  title: "Full-Stack Web Developer",
  email: "tayyebaslam65@gmail.com",
  phone: "+92 3148 257126",
  location: "Pakistan",
  github: "https://github.com/TayyebAslam", // Placeholder for GitHub link
  linkedin: "https://www.linkedin.com/in/tayyeb-aslam" // Placeholder for LinkedIn link
};

export const careerObjective = `Experienced Full-Stack Web Developer with 2+ years of hands-on experience in designing, developing, and maintaining dynamic web applications. Proficient in Next.js and Node.js for modern full-stack development, PHP Laravel for robust backend systems, and React.js for creating engaging user interfaces. Skilled in database management with PostgreSQL, MySQL, and MongoDB, experienced in automated email services and cron job implementations. Passionate about delivering high-quality, scalable solutions that meet business requirements and enhance user experience.`;

export const workExperience: WorkExperience[] = [
  {
    company: "VirtueNetz",
    position: "Backend Developer",
    duration: "April 2022 - Present",
    location: "Onsite",
    responsibilities: [
      "Developed and maintained robust backend systems using PHP Laravel framework",
      "Designed and implemented RESTful APIs for seamless frontend-backend communication",
      "Optimized database queries and managed MySQL databases for improved performance",
      "Collaborated with cross-functional teams to deliver high-quality web applications",
      "Implemented security best practices and authentication systems",
      "Participated in code reviews and maintained coding standards",
      "Deployed applications and managed server configurations",
      "Troubleshot and resolved technical issues to ensure system reliability"
    ]
  }
];

export const projects: Project[] = [
  {
    name: "Orthodontic Project",
    description: "A comprehensive web application for orthodontic practice management, featuring patient records, treatment planning, and appointment scheduling with automated notifications and data processing.",
    technologies: ["Next.js","Node.js", "PostgreSQL"],
    features: [
      "Patient management system",
      "Treatment progress tracking",
      "Appointment scheduling",
      "Medical records management",
      "Automated email notifications",
      "Scheduled data processing with cron jobs",
      "Real-time updates and notifications"
    ]
  },
  {
    name: "Canteen Management System",
    description: "Complete food service management platform for institutional canteens with menu management, ordering system, and inventory tracking.",
    technologies: ["PHP Laravel", "MySQL", "Bootstrap", "JavaScript"],
    features: [
      "Menu and item management",
      "Order processing system",
      "Inventory tracking",
      "Payment integration",
      "Reporting dashboard"
    ]
  },
  {
    name: "Logistics & Shipment System",
    description: "End-to-end logistics platform for tracking shipments, managing deliveries, and optimizing transportation routes with automated notifications and scheduled operations.",
    technologies: ["Next.js","Node.js", "PostgreSQL"],
    features: [
      "Real-time shipment tracking",
      "Route optimization",
      "Delivery management",
      "Customer portal",
      "Analytics dashboard",
      "Automated status notifications",
      "Scheduled shipment processing"
    ]
  },
  {
    name: "Horse Health Record App",
    description: "Specialized veterinary application for maintaining comprehensive health records of horses, including medical history and treatment schedules with automated reminders and data processing.",
    technologies: ["Next.js","Node.js", "PostgreSQL"],
    features: [
      "Health record management",
      "Medical history tracking",
      "Treatment scheduling",
      "Veterinary reports",
      "Health analytics",
      "Automated appointment reminders",
      "Scheduled health check notifications"
    ]
  },
  {
    name: "Additional Projects",
    description: "Various other web applications and systems developed using modern web technologies, demonstrating versatility in different domains and technical stacks.",
    technologies: ["PHP Laravel", "React.js", "MySQL", "JavaScript", "CSS"]
  }
];

export const skills: Skill[] = [
  {
    category: "Frontend",
    items: ["Next.js", "React.js", "Vue.js", "HTML5", "CSS3", "JavaScript", "Bootstrap", "Tailwind CSS", "Responsive Design"]
  },
  {
    category: "Backend",
    items: ["PHP Laravel", "Node.js", "RESTful APIs", "Authentication", "Security Best Practices", "Server Management", "Email Services", "Cron Jobs"]
  },
  {
    category: "Databases",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Database Design", "Query Optimization", "Data Management"]
  },
  {
    category: "Tools & Others",
    items: ["Git", "Version Control", "Code Review", "Deployment", "Troubleshooting", "Project Management"]
  }
];

export const education: Education[] = [
    
  {
    degree: "Intermediate (FSc Pre-Medical)",
    institution: "Punjab group of colleges",
    year: "2016-2018",
    grade: "Grade A"
  },
  {
    degree: "Matriculation (Science)",
    institution: "Alpine Public School", 
    year: "2014-2016",
    grade: "Grade A"
  }
];

export const certifications: Certification[] = [
  {
    name: "Laravel & MySQL Course",
    issuer: "Azad Chai Wala Institute",
    year: "2023"
  }
];

export const achievements: Achievement[] = [
  {
    title: "Outstanding Performance Award",
    organization: "VirtueNetz",
    description: "Recognized for exceptional performance and contribution to successful project deliveries",
    year: "2023"
  }
];