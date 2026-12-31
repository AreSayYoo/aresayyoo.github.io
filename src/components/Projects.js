import { featuredProjects } from "../data/projects";
import { site } from "../data/site";
import ProjectCard from "./ProjectCard";

export default function Projects({ heading = "Projects", intro }) {
  return (
    <section className="section" id="projects" aria-labelledby="projects-title">
      <div className="section__heading">
        <p className="eyebrow">Built on GitHub</p>
        <h2 id="projects-title">{heading}</h2>
        <p>
          {intro ||
            "Projects I designed and developed, including public GitHub work plus Docklink and ClearMic. Strongest full-stack and client work is listed first."}
        </p>
      </div>
      <div className="projects-grid">
        {featuredProjects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      <p className="section__footer-link">
        More repositories are on{" "}
        <a href={site.github} target="_blank" rel="noopener noreferrer">
          github.com/{site.githubHandle}
        </a>
        .
      </p>
    </section>
  );
}
