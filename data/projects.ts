export type Project = {
  title: string;
  description: string;
  stack: string[];
  href?: string;
  image?: string;
  /** "soon" renders a placeholder card with no link or image. */
  status: "live" | "soon";
};

/**
 * The only file you need to edit to update the portfolio.
 * To add a project: drop a screenshot in /public/projects, then add an entry here.
 * For the upcoming dashboard + store project, replace the "soon" entry with a real one.
 */
export const projects: Project[] = [
  {
    title: "Store Dashboard",
    description:
      "Store dashboard for products, orders and staff, with a UI designed in Figma. Still in progress, with Supabase and auth next.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Auth", "Figma"],
    href: "https://store-dashboard-nine.vercel.app",
    status: "live",
  },
  {
    title: "Vision Upgrade",
    description: "Marketing website plus an admin dashboard.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS"],
    href: "https://vision-upgrade.vercel.app",
    image: "/projects/vision-upgrade.jpg",
    status: "live",
  },
  {
    title: "NovaByte Courses",
    description: "Course catalog site for a tech academy.",
    stack: ["Next.js", "Tailwind CSS"],
    href: "https://novabyte-courses.vercel.app",
    image: "/projects/novabyte-courses.jpg",
    status: "live",
  },
  {
    title: "React Native App",
    description: "Mobile app built with Expo and Zustand.",
    stack: ["React Native", "Expo", "Zustand"],
    status: "live",
  },
];

export const profile = {
  name: "Omar Salah",
  role: "Frontend Developer",
  bio: "Self-taught frontend developer. I have built three projects, one of them paid client work. Currently learning Frappe/ERPNext, then FastAPI.",
  stack: ["React", "Next.js", "TypeScript", "Tailwind CSS", "React Native / Expo"],
  email: "networksify@gmail.com",
  github: "https://github.com/networksify",
  linkedin: "https://linkedin.com/in/omar-salah-47a29a392",
  whatsapp: "https://wa.me/201096514988",
  phoneDisplay: "+20 109 651 4988",
  cv: "/cv/omar-salah-cv.pdf",
  photo: "/omar-salah.jpg",
};
