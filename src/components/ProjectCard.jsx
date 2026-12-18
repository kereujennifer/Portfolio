
export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col py-6 transition-transform duration-300 hover:-translate-y-1">
      <div className="mb-6 flex items-center justify-between">
        <span className="font-mono text-xs text-zinc-400">
          PROJECT / {String(project.id).padStart(2, "0")}
        </span>

        <span className="text-zinc-400 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1">
          ↗
        </span>
      </div>

      <h3 className="mb-3 text-xl font-semibold tracking-tight text-zinc-900">
        {project.title}
      </h3>

      {project.subtitle && (
        <p className="mb-4 font-mono text-xs text-zinc-500">
          {project.subtitle}
        </p>
      )}

      <p className="mb-8 flex-grow text-sm leading-7 text-zinc-600">
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 border-t border-zinc-100 pt-5">
        {project.technologies.map((technology) => (
          <span
            key={technology}
            className="bg-zinc-100 px-2.5 py-1 font-mono text-xs text-zinc-600"
          >
            {technology}
          </span>
        ))}
      </div>
    </article>
  );
}
