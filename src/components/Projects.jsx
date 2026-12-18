import ProjectCard from "./ProjectCard";
import {myProjects} from "../data/MyProjects";

export default function Projects() {
  return (
<section id="projects" className="py-20 px-6">
          <h2 className="text-center text-3xl font-semibold">
        My Work
      </h2>

      <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {myProjects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>
    </section>
  );
}