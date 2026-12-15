import type { Project } from "@/data/projects";

function ArrowUpRight() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 17 17 7M8 7h9v9" />
    </svg>
  );
}

export default function ProjectCard({ project }: { project: Project }) {
  if (project.status === "soon") {
    return (
      <article className="flex min-h-[11rem] flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 p-8 text-center dark:border-slate-800">
        <span className="text-xs uppercase tracking-widest text-slate-400 dark:text-slate-500">Next up</span>
        <h3 className="mt-2 text-base font-medium text-slate-500 dark:text-slate-400">{project.title}</h3>
        <p className="mt-1 text-sm text-slate-400 dark:text-slate-500">{project.description}</p>
      </article>
    );
  }

  const body = (
    <>
      {project.image && (
        <div className="overflow-hidden border-b border-slate-200 dark:border-slate-800">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.image}
            alt={`${project.title} homepage screenshot`}
            className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            loading="lazy"
          />
        </div>
      )}
      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-lg font-semibold tracking-tight">{project.title}</h3>
          {project.href && (
            <span className="mt-1 shrink-0 text-slate-400 transition group-hover:text-slate-900 dark:group-hover:text-slate-100">
              <ArrowUpRight />
            </span>
          )}
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{project.description}</p>
        {project.stack.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <li
                key={tech}
                className="rounded-md bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-400"
              >
                {tech}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );

  if (!project.href) {
    return (
      <article className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800">{body}</article>
    );
  }

  return (
    <a
      href={project.href}
      target="_blank"
      rel="noreferrer noopener"
      className="group block overflow-hidden rounded-xl border border-slate-200 transition hover:border-slate-300 hover:shadow-sm dark:border-slate-800 dark:hover:border-slate-700"
    >
      {body}
    </a>
  );
}
