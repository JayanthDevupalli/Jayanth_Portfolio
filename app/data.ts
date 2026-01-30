import { Github, Linkedin, Mail, FileText, Code, Database, Terminal, Cpu, Award, GraduationCap } from "lucide-react";

export const portfolioData = {
    hero: {
        name: "Devupalli Jayanth",
        title: "Full Stack Developer",
        tagline: "Building scalable, reliable, and user-focused web & AI solutions.",
        description: "I’m a Final-year B.Tech Computer Science student with hands-on experience in full-stack web technologies and AI software development. I build scalable systems and have a solid understanding of data structures and algorithms.",
        actions: [
            { label: "Download Resume", href: "/Jayanth_RESUME.pdf", primary: true, icon: FileText },
            { label: "Contact Me", href: "#contact", primary: false, icon: Mail },
        ],
    },
    about: {
        title: "About Me",
        description: "I am a Computer Science & Engineering student at ACE Engineering College (2022–2026) with a GPA of 8.63/10.0. I am skilled in Java, C++, Python, and SQL, and passionate about delivering high-quality solutions. My focus ranges from building MERN stack applications to experimenting with AI/ML workflows.",
        stats: [
            { label: "GPA", value: "8.63" },
            { label: "Projects", value: "5+" },
            { label: "Certifications", value: "5" },
        ],
    },
    education: [
        {
            degree: "B.Tech in Computer Science & Engineering",
            school: "ACE Engineering College",
            period: "Oct 2022 – Mar 2026",
            grade: "GPA: 8.63/10.0",
            desc: "Focused on Data Structures, Algorithms, and Full Stack Development."
        },
        {
            degree: "Class XII (Intermediate)",
            school: "Deeksha Junior College",
            period: "2020 – 2022",
            grade: "Grade: 95%",
            desc: "Major in Mathematics, Physics, and Chemistry."
        },
        {
            degree: "Class X (SSC)",
            school: "Dr. KKR Gowtham Concept School",
            period: "2019 – 2020",
            grade: "GPA: 10.0",
            desc: "Completed secondary education with distinction."
        }
    ],
    certifications: [
        {
            title: "Data Structures and Algorithms",
            issuer: "Smart Interviews",
            date: "2025",
            link: "#"
        },
        {
            title: "UiPath Certified Professional",
            issuer: "UiPath",
            date: "2025",
            link: "#"
        },
        {
            title: "Java Full Stack SpringBoot",
            issuer: "Wipro TalentNext",
            date: "2025",
            link: "#"
        },
        {
            title: "Programming Essentials in Python & C",
            issuer: "Cisco",
            date: "2023–2024",
            link: "#"
        },
        {
            title: "The Joy of Computing using Python",
            issuer: "NPTEL Elite",
            date: "2023",
            link: "#"
        }
    ],
    experience: [
        {
            company: "EduSkills Foundation",
            role: "AI & ML Internship",
            period: "Internship",
            description: "Built and evaluated machine learning workflows using Python, including data preprocessing, feature engineering, and model experimentation on real-world datasets. Applied agile principles to write modular code and validate model performance.",
        },
    ],
    testimonials: [
        {
            quote: "Jayanth's ability to quickly grasp complex concepts and apply them practically is remarkable. His work on the AI debate platform showed exceptional problem-solving skills.",
            name: "Prof. Rajesh Kumar",
            role: "Faculty Advisor",
            organization: "ACE Engineering College"
        },
        {
            quote: "A dedicated learner who consistently delivers high-quality code. His contributions to our ML projects were invaluable and demonstrated strong technical acumen.",
            name: "Mentor at EduSkills",
            role: "ML Team Lead",
            organization: "EduSkills Foundation"
        },
        {
            quote: "Jayanth combines technical excellence with great communication skills. He's always willing to help teammates and share knowledge.",
            name: "Peer Developer",
            role: "Fellow Student",
            organization: "ACE Engineering College"
        }
    ],
    projects: [
        {
            title: "PrismMinds - Debate Platform",
            description: "A multi-agent LLM debate platform generating persona-based viewpoints with coherent arguments. Includes a Synthesis Agent for consensus identification with 85%+ accuracy.",
            tags: ["Next.js", "Node.js", "Firebase", "AI/LLM", "WebSockets"],
            demoLink: "https://prismminds.vercel.app/",
            repoLink: "https://github.com/JayanthDevupalli/PrismMinds---AI-Powered-Debates",
            images: [
                "/prism1.png",
                "/prism2.png",
                "/prism3.png",
                "/prism4.png",
                "/prism5.png",
                "/prism6.png",
                "/prism7.png",
                "/prism8.png"
            ]
        },
        {
            title: "InsightPulse - Data Exploration",
            description: "Scalable system converting natural-language queries into optimized Python/Pandas pipelines. Handles 1,000+ queries with MongoDB session persistence.",
            tags: ["Python", "Pandas", "NLP", "Streamlit", "MongoDB"],
            demoLink: "https://datawhisper.streamlit.app/",
            repoLink: "https://github.com/JayanthDevupalli/AI-Driven-Data-Exploration",
            images: [
                "/mini1.png",
                "/mini2.png",
                "/mini3.png"
            ]
        },
        {
            title: "BudgetBoss - Finance Dashboard",
            description: "Responsive finance dashboard with secure authentication and real-time multi-device sync, reducing manual expense tracking by 70%.",
            tags: ["ReactJS", "Tailwind CSS", "Firebase"],
            demoLink: "https://budgetboss-flame.vercel.app/",
            repoLink: "https://github.com/JayanthDevupalli/budgetboss",
            images: [
                "/bb1.png",
                "/bb2.png",
                "/bb3.png",
                "/bb4.png",
                "/bb5.png",
                "/bb6.png"
            ]
        },
    ],
    skills: [
        {
            category: "Languages & Core",
            items: [
                { name: "Java", level: 90 },
                { name: "Python", level: 85 },
                { name: "C++", level: 80 },
                { name: "SQL", level: 85 },
                { name: "DSA", level: 88 },
                { name: "System Design", level: 75 },
            ]
        },
        {
            category: "Web & Cloud",
            items: [
                { name: "ReactJS", level: 90 },
                { name: "NextJS", level: 85 },
                { name: "Node.js", level: 82 },
                { name: "MongoDB", level: 80 },
                { name: "Firebase", level: 85 },
                { name: "GitHub", level: 88 },
            ]
        },
        {
            category: "Tools & AI",
            items: [
                { name: "Git", level: 90 },
                { name: "Machine Learning", level: 75 },
                { name: "Streamlit", level: 80 },
                { name: "Pandas", level: 82 },
                { name: "VS Code", level: 95 },
                { name: "Agile", level: 78 },
            ]
        },
    ],
    contact: {
        email: "devupallijayanth@gmail.com",
        phone: "+91 9391082866",
        socials: [
            { label: "GitHub", href: "https://github.com/JayanthDevupalli", icon: Github },
            { label: "LinkedIn", href: "https://linkedin.com/in/devupallijayanth", icon: Linkedin },
            { label: "Email", href: "mailto:devupallijayanth@gmail.com", icon: Mail },
        ],
    },
};
