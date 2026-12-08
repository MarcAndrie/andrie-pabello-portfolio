
export default function About() {
  return (
    <section id="about" className="border-t border-foreground/10">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-24 md:grid-cols-[1fr_2fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-olive">
            01 / About Me
          </p>
          <h2 className="mt-4 font-heading text-3xl font-bold">
            A little about myself.
          </h2>
        </div>

        <div className="space-y-5 text-base leading-8 text-foreground/75">
          <p>
            I'm a Computer Science graduate from Emilio Aguinaldo College –
            Cavite with hands-on experience in full-stack application development,
            backend engineering, and relational database management.
          </p>

          <p>
            I have built web applications involving REST APIs, authentication,
            role-based access, real-time communication, and secure data
            management. My internship and academic projects have strengthened
            my ability to translate requirements into functional software.
          </p>

          <p>
            I demonstrate analytical problem-solving and independent technical
            learning, and I'm looking for a junior software engineering role
            where I can contribute, learn, and grow with a development team.
          </p>
        </div>
      </div>
    </section>
  );
}
