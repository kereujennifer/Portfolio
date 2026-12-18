
const experiences = [
  {
    role: "Junior Software Developer",
    company: "Abno Softwares International",
    period: "Apr 2024 – Present",
    description:
      "Developing and maintaining web applications using C#, ASP.NET Core, Entity Framework Core and SQL Server. Working on REST API integrations, database optimization, application security and production troubleshooting.",
    technologies: ["C#", "ASP.NET Core", "EF Core", "SQL Server", "JavaScript"],
  },
  {
    role: "Trainee Software Developer",
    company: "Abno Softwares International",
    period: "Sep 2023 – Apr 2024",
    description:
      "Contributed to the development of web applications, implemented application features, worked with databases and gained practical experience in software development and debugging.",
    technologies: ["C#", "ASP.NET Core MVC", "SQL Server", "JavaScript"],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="border-t border-zinc-200 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-12">
          <p className="mb-3 font-mono text-xs tracking-widest text-zinc-400">
            BACKGROUND
          </p>
          <h2 className="text-3xl font-semibold tracking-tight text-zinc-900">
            Experience
          </h2>
        </div>

        <div className="space-y-12">
          {experiences.map((experience, index) => (
            <article
              key={experience.role}
              className="grid gap-4 md:grid-cols-[200px_1fr]"
            >
              <div className="font-mono text-xs text-zinc-400">
                {experience.period}
              </div>

              <div>
                <h3 className="text-lg font-semibold text-zinc-900">
                  {experience.role}
                </h3>

                <p className="mt-1 text-sm text-zinc-500">
                  {experience.company}
                </p>

                <p className="mt-4 max-w-2xl text-sm leading-7 text-zinc-600">
                  {experience.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-600"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
