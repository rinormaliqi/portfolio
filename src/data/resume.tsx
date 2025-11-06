import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";

export const DATA = {
  name: "Rinor Maliqi",
  initials: "RM",
  url: "https://rinormaliqi.pikembipresje.com", // personal/agency site (update if you prefer another)
  location: "Prishtina, Kosovo",
  locationLink: "https://www.google.com/maps/place/Pristina",
  description:
"Frontend Developer focused on building modern web/software experiences with Next.js, React, and TailwindCSS creating fast, functional, and visually refined solutions.",  summary:
    "I’m a Front-End Developer working on freelance projects with local hands-on experience over the past few years. I focus on building real-world, user-centered web products and developing niche SaaS platforms. I enjoy working with React/Next.js, TypeScript, and Tailwind CSS, with a strong emphasis on clean design, performance, and scalability.",
  avatarUrl: "/rinori.png", // drop your image into /public as rinor.png
  skills: [
    "React",
    "Angular",
    "Next.js",
    "TypeScript",
    "Node.js",
    "C++",
    "Java (Spring Boot)",
    "PostgreSQL",
    "Supabase",
    "TailwindCSS",
    "Docker",
    "AWS",
    "Git",
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "rmaliqi75@gmail.com", // TODO: replace with your preferred email
    tel: "+383 44 879 290",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/rinormaliqi",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/rinor-maliqi-646a2233a/", // TODO: update if different
        icon: Icons.linkedin,
        navbar: true,
      },
      email: {
        name: "Send Email",
        url: "mailto:rmaliqi75@gmail.com",
        icon: Icons.email,
        navbar: false,
      },
    },
  },

  work: [
        {
      company: "Freelance / Independent",
      href: "",
      badges: ["Web Dev"],
      location: "Remote",
      title: "Full‑Stack Developer",
      logoUrl: "/freelance.jpg",
      start: "Jul-2025",
      end: "Sep-2025",
      description:
"Developing the frontend of a private healthcare platform using Next.js and Tailwind, focused on clean UI and smooth user experience."    },
    {
      company: "Zero Gravity Solutions",
      href: "/",
      badges: ["Frontend Developer"],
      location: "Prishtina, Kosovo / Remote",
      title: "Frontend Developer",
      logoUrl: "/pmp.png",
      start: "Oct-2024",
      end: "June-2025",
      description:
"Working on the frontend of an innovative cycling platform ,building modern, responsive interfaces and improving user experience."    },
    {
      company: "Rubik L.L.C",
      href: "",
      badges: ["Web Dev"],
      location: "Prishtina, Kosovo",
      title: "FrontEnd Developer",
      logoUrl: "/rubik.jpg",
      start: "Nov-2023",
      end: "June-2024",
      description:
"Developing the frontend of a private company platform using Next.js and Tailwind, focused on clean UI and smooth user experience."    },
    {
      company: "Freelance / Independent",
      href: "",
      badges: ["Web Dev"],
      location: "Remote",
      title: "Full‑Stack Developer",
      logoUrl: "/freelance.jpg",
      start: "Apr-2023",
      end: "Dec-2023",
      description:
"Developing the frontend of a private company platform using Next.js and Tailwind, focused on clean UI and smooth user experience."    },
  ],
education: [
  {
    school: "University of Prishtina — Faculty of Electrical & Computer Engineering",
    href: "https://uni-pr.edu/",
    degree: "BSc, Software Engineering",
    logoUrl: "/uni.png",
    start: "Oct 2021",
    end: "Jun 2025",
  },
  {
    school: "Gjirafa Life Program",
    href: "https://gjirafa.com",
    degree: "Digital Skills & Innovation Program",
    logoUrl: "/life.png",
    start: "Apr 2022",
    end: "Sep 2022",
  },
  {
    school: "Raiffeisen Bank — Rise One Program",
    href: "https://www.raiffeisen-kosovo.com/",
    degree: "Entrepreneurship & Leadership Development",
    logoUrl: "/rise.jpg",
    start: "Jan 2023",
    end: "Apr 2023",
  },
  {
    school: "Bit Academy",
    href: "https://bit-academy.com/",
    degree: "React JavaScript & Soft Skills (200h)",
    logoUrl: "/bit.jpeg",
    start: "Jul 2023",
    end: "Dec 2023",
  },
  {
    school: "ICT Kosova",
    href: "https://ictkosovo.eu/",
    degree: "Big Data Analytics / Data Science",
    logoUrl: "/ict.png",
    start: "Feb 2024",
    end: "Jun 2024",
  },
],

projects: [
  {
    title: "KF Dukagjini Official Website",
    href: "https://kfdukagjini.net",
    dates: "2024",
    active: true,
    description:
      "Official club website featuring dynamic news, player and staff profiles, fixtures, and CMS-based management.",
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    links: [
      { type: "Website", href: "https://kfdukagjini.net", icon: <Icons.globe className="size-3" /> },
    ],
    image: "",
    video: "",
  },
  {
    title: "Bytyqi & Partners Law Firm",
    href: "",
    dates: "2025",
    active: true,
    description:
      "Professional website for a law firm, designed to showcase legal services, expertise, and team profiles with a modern UI.",
    technologies: ["React", "TailwindCSS", "TypeScript"],
  links: [
      { type: "Website", href: "https://bytyqipartners.com", icon: <Icons.globe className="size-3" /> },
    ],
    image: "",
    video: "",
  },
  {
    title: "Bio Center Physiotherapy",
    href: "",
    dates: "2025",
    active: true,
    description:
      "Healthcare website for a physiotherapy center with service pages, booking options, and responsive design for all devices.",
    technologies: ["Next.js", "TailwindCSS"],
      links: [
      { type: "Website", href: "https://biocenter-ks.com", icon: <Icons.globe className="size-3" /> },
    ],
    image: "",
    video: "",
  },
  {
    title: "E-Commerce Web Platform",
    href: "https://ecommerce-demo.pikembipresje.com",
    dates: "2025",
    active: true,
    description:
      "Fully functional e-commerce demo with product listings, cart, checkout",
    technologies: ["Next.js", "TypeScript", "TailwindCSS"],
    links: [
      { type: "Website", href: "https://ecommerce-demo.pikembipresje.com", icon: <Icons.globe className="size-3" /> },
    ],
    image: "",
    video: "",
  },
],
  hackathons: [],
} as const;
