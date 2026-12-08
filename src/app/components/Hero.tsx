
export default function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[calc(100svh-4.5rem)] max-w-6xl flex-col justify-center px-6 py-24"
    >
      <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-olive">
        Junior Software Engineer · Full-Stack Developer
      </p>

      <h1 className="max-w-4xl font-heading text-5xl font-bold leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
        Building practical solutions with{" "}
        <span className="text-olive">clean software.</span>
      </h1>

      <p className="mt-8 max-w-2xl text-lg leading-8 text-foreground/75">
        Hi, I'm Andrie Pabello. I'm a Computer Science graduate focused on
        full-stack development, backend engineering, and relational databases.
        I enjoy turning requirements into reliable, user-focused applications.
      </p>

      <div className="mt-10 flex flex-wrap gap-4">
        <a
            href="/Resume-Marc-Andrie-Pabello.pdf"
            download="Resume - Marc Andrie Pabello.pdf"
            className="rounded-full border border-foreground/25 px-7 py-3.5 text-sm font-semibold transition-colors hover:border-olive hover:text-olive"
        >
            Download Résumé ↓
        </a>
        <a
          href="#projects"
          className="rounded-full bg-olive px-7 py-3.5 text-sm font-semibold !text-background transition-colors hover:bg-foreground"
        >
          Explore My Projects ↗
        </a>

        <a
          href="#contact"
          className="rounded-full border border-foreground/25 px-7 py-3.5 text-sm font-semibold transition-colors hover:border-olive hover:text-olive"
        >
          Get in Touch
        </a>
      </div>

      <div className="mt-24 flex flex-wrap justify-between gap-4 border-t border-foreground/15 pt-6 text-xs font-medium uppercase tracking-wider text-foreground/60">
        <span>Next.js · ASP.NET Core · PostgreSQL · REST APIs</span>
        <span>Cavite, Philippines</span>
      </div>
    </section>
  );
}
