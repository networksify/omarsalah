import ProjectCard from "@/components/ProjectCard";
import ThemeToggle from "@/components/ThemeToggle";
import { profile, projects } from "@/data/projects";

function Icon({ name }: { name: "mail" | "github" | "linkedin" | "download" | "whatsapp" }) {
  const common = {
    width: 16,
    height: 16,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  };
  if (name === "mail")
    return (
      <svg {...common}>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="m3 7 9 6 9-6" />
      </svg>
    );
  if (name === "github")
    return (
      <svg {...common}>
        <path d="M9 19c-4 1.5-4-2.5-6-3m12 5v-3.9a3.4 3.4 0 0 0-.9-2.6c3-.3 6.1-1.5 6.1-6.7A5.2 5.2 0 0 0 18.8 4a4.9 4.9 0 0 0-.1-3.6s-1.1-.3-3.6 1.4a12.4 12.4 0 0 0-6.6 0C6 0 4.9.4 4.9.4A4.9 4.9 0 0 0 4.8 4a5.2 5.2 0 0 0-1.4 3.7c0 5.2 3 6.4 6 6.7a3.4 3.4 0 0 0-.9 2.6V20" transform="translate(2 1.5) scale(0.92)" />
      </svg>
    );
  if (name === "whatsapp")
    return (
      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2zm0 18.13h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.19 8.19 0 0 1-1.26-4.36c0-4.54 3.7-8.23 8.25-8.23a8.2 8.2 0 0 1 5.83 2.42 8.18 8.18 0 0 1 2.41 5.82c0 4.54-3.7 8.24-8.24 8.24zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.16.25-.64.81-.79.98-.14.16-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.15-.25-.02-.38.11-.51.11-.11.25-.29.37-.44.12-.14.16-.25.25-.41.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.16 0-.43.06-.66.31-.23.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.24 3.75.59.25 1.05.4 1.41.51.59.19 1.13.16 1.56.1.47-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.14-1.18-.06-.11-.22-.17-.47-.29z" />
      </svg>
    );
  if (name === "linkedin")
    return (
      <svg {...common}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-13h4v1.5A5 5 0 0 1 16 8z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  return (
    <svg {...common}>
      <path d="M12 3v12m0 0 4-4m-4 4-4-4" />
      <path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2" />
    </svg>
  );
}

const linkClass =
  "inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100";

export default function Home() {
  return (
    <div className="mx-auto max-w-content px-6 sm:px-8">
      <header className="flex items-center justify-between py-8">
        <span className="text-sm font-medium tracking-tight">{profile.name}</span>
        <ThemeToggle />
      </header>

      <main>
        <section className="pb-16 pt-10 sm:pb-20 sm:pt-16">
          <div className="flex flex-col-reverse gap-8 sm:flex-row sm:items-start sm:justify-between sm:gap-12">
            <div className="min-w-0">
              <p className="text-sm text-slate-500 dark:text-slate-400">{profile.role}</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{profile.name}</h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 dark:text-slate-400">
                {profile.bio}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={`mailto:${profile.email}`} className={linkClass}>
                  <Icon name="mail" />
                  {profile.email}
                </a>
                <a href={profile.github} target="_blank" rel="noreferrer noopener" className={linkClass}>
                  <Icon name="github" />
                  GitHub
                </a>
                <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className={linkClass}>
                  <Icon name="linkedin" />
                  LinkedIn
                </a>
                <a href={profile.whatsapp} target="_blank" rel="noreferrer noopener" className={linkClass}>
                  <Icon name="whatsapp" />
                  WhatsApp
                </a>
              </div>

              <div className="mt-6">
                <a
                  href={profile.cv}
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
                >
                  <Icon name="download" />
                  Download CV
                </a>
              </div>
            </div>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={profile.photo}
              alt={`${profile.name} portrait`}
              width={128}
              height={128}
              className="h-24 w-24 shrink-0 rounded-full object-cover ring-1 ring-slate-200 sm:h-32 sm:w-32 dark:ring-slate-800"
            />
          </div>
        </section>

        <section className="border-t border-slate-200 py-12 dark:border-slate-800">
          <h2 className="text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">Stack</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {profile.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-full border border-slate-200 px-3 py-1.5 text-sm text-slate-700 dark:border-slate-800 dark:text-slate-300"
              >
                {tech}
              </li>
            ))}
          </ul>
        </section>

        <section id="work" className="border-t border-slate-200 py-12 dark:border-slate-800">
          <h2 className="text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">Work</h2>
          <div className="mt-6 grid gap-6">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </section>

        <section id="contact" className="border-t border-slate-200 py-12 dark:border-slate-800">
          <h2 className="text-xs font-medium uppercase tracking-widest text-slate-400 dark:text-slate-500">Contact</h2>
          <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-400">
            Open to frontend work. The fastest way to reach me is email.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="mt-5 inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-medium transition hover:border-slate-400 dark:border-slate-800 dark:hover:border-slate-600"
          >
            <Icon name="mail" />
            {profile.email}
          </a>
          <div className="mt-4">
            <a
              href={profile.whatsapp}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex items-center gap-2 text-sm text-slate-600 transition hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100"
            >
              <Icon name="whatsapp" />
              WhatsApp: {profile.phoneDisplay}
            </a>
          </div>
        </section>
      </main>

      <footer className="flex flex-col gap-2 border-t border-slate-200 py-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between dark:border-slate-800 dark:text-slate-500">
        <span>
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span>Built with Next.js and Tailwind CSS</span>
      </footer>
    </div>
  );
}
