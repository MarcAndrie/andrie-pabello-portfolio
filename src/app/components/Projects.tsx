
const projects = [
  {
    number: "01",
    name: "EAC-C Room Scheduling System & Room Finder",
    category: "Full-Stack Thesis Project",
    github: "https://github.com/MarcAndrie",
    description:
      "A full-stack room scheduling platform with role-based functionality for administrators, faculty, and students.",
    tools: ["PostgreSQL", "React", "Next.js", "Socket.IO", "JWT", "CSP"],
    highlights: [
      "Constraint-based scheduling conflict detection",
      "Real-time room availability with WebSockets",
      "50+ secure REST API endpoints",
      "JWT auth and bulk CSV/XLSX uploads",
    ],
  },
  {
    number: "02",
    name: "Google Docs Clone",
    category: "Document Management & Collaboration",
    github: "https://github.com/MarcAndrie",
    description:
      "A web-based document management application for creating, editing, organizing, and sharing documents.",
    tools: ["PHP", "JavaScript", "MySQL", "HTML", "CSS"],
    highlights: [
      "Read/write document permissions",
      "User management and access control",
      "Asynchronous JavaScript and PHP APIs",
      "Automatic saving, messaging, and activity logs",
    ],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="border-t border-foreground/10">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <p className="text-sm font-semibold uppercase tracking-widest text-olive">
          03 / Featured Projects
        </p>

        <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-heading text-3xl font-bold">
            Selected work.
          </h2>
          <p className="max-w-sm text-sm leading-6 text-foreground/65">
            A collection of projects demonstrating my full-stack,
            backend, database, and problem-solving skills.
          </p>
        </div>

        <div className="mt-12 space-y-8">
          {projects.map((project) => (
            <article
              key={project.number}
              className="grid gap-8 border-t border-foreground/20 py-8 md:grid-cols-[100px_1fr]"
            >
              <span className="font-heading text-3xl font-bold text-olive/60">
                {project.number}
              </span>

              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-olive">
                  {project.category}
                </p>

                <h3 className="mt-2 font-heading text-2xl font-bold">
                  {project.name}
                </h3>

                <p className="mt-4 max-w-3xl leading-7 text-foreground/75">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-full bg-sage/30 px-3 py-1.5 text-xs font-medium"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((highlight) => (
                    <p key={highlight} className="text-sm text-foreground/80">
                      <span className="mr-2 text-olive">↗</span>
                      {highlight}
                    </p>
                  ))}
                </div>

                <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-olive transition-colors hover:text-foreground"
                >
                    View on GitHub
                    <span aria-hidden="true">↗</span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
