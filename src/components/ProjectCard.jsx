export default function ProjectCard({
  title,
  image,
  description,
  tech,
  github,
  live,
}) {
  return (
    <div className="project-card">
      <img src={image} alt={title} className="project-img" />
      <h3>{title}</h3>
      <p>{description}</p>
      <p className="tech">{tech.join(", ")}</p>
      <div className="links">
        <a href={github} target="_blank">
          GitHub
        </a>
        {live && (
          <a href={live} target="_blank">
            Live Demo
          </a>
        )}
      </div>
    </div>
  );
}
