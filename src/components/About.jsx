
export default function About() {
  return (
    <section id="about" className="border-t border-zinc-200 px-6 py-20">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[200px_1fr]">
        <div>
          <p className="font-mono text-xs tracking-widest text-zinc-400">
            A LITTLE ABOUT ME
          </p>
        </div>

        <div>
          <h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-tight text-zinc-900">
            I enjoy building software that makes a difference.
          </h2>

          <div className="mt-6 max-w-2xl space-y-5 text-sm leading-8 text-zinc-600">
            <p>
              I'm a Software Developer based in Kenya with 3 years of
              experience building and maintaining web applications.
              My primary focus is backend development using C#,
              ASP.NET Core and SQL Server, alongside frontend
              development with React and JavaScript.
            </p>

            <p>
              I enjoy solving technical problems, designing application
              logic, working with APIs and improving existing systems.
              I'm particularly interested in building scalable,
              maintainable applications that address real-world needs.
            </p>

            <p>
              I'm continuously learning and expanding my technical
              skills, with a growing interest in cloud technologies
              and modern software architecture.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
