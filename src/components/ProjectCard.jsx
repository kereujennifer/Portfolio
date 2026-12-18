
export default function ProjectCard({ project }) {
  return (
    <article className="group flex h-full flex-col py-6">
      <div className="mb-6 flex items-center justify-between">
        <span className="font-mono text-xs text-zinc-400">
          PROJECT / {String(project.id).padStart(2, "0")}
        </span>

        <span className="font-mono text-xs text-zinc-400">
          {project.status}
        </span>
      </div>

      <h3 className="text-xl font-semibold tracking-tight text-zinc-900">
        {project.title}
      </h3>

      <p className="mt-2 font-mono text-xs text-zinc-500">
        {project.subtitle}
      </p>

      <p className="mt-5 text-sm leading-7 text-zinc-600">
        {project.description}
      </p>

      {project.features && (
        <div className="mt-6">
          <p className="mb-3 font-mono text-xs text-zinc-400">
            KEY FEATURES
          </p>

          <ul className="space-y-2">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex gap-2 text-sm text-zinc-600"
              >
                <span className="text-zinc-400">—</span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-auto flex flex-wrap gap-2 pt-7">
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
