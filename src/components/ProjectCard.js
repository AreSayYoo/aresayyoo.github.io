export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card__top">
        <h3>{project.name}</h3>
        <p className="project-card__repo">{project.repo}</p>
      </div>
      <p>{project.summary}</p>
      <ul className="tag-list" aria-label={`${project.name} tech stack`}>
        {project.stack.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="project-card__links">
        {project.privateRepo ? (
          <span className="project-card__private">private repo</span>
        ) : (
          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        )}
        {project.liveUrl ? (
          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
            Live demo
          </a>
        ) : (
          <span className="project-card__code-only">
            {project.privateRepo ? "No public demo" : "Code only"}
          </span>
        )}
      </div>
    </article>
  );
}
