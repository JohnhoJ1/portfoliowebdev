import ProjectCard from "./ProjectCard";

const projects = [
  {
    title: "Portfolio Website",
    image: "https://via.placeholder.com/300",
    description: "My first React portfolio project",
    tech: ["React", "CSS"],
    github: "#",
    live: "#",
  },
  {
    title: "Todo App",
    image: "https://via.placeholder.com/300",
    description: "A simple React Todo App",
    tech: ["React", "JS"],
    github: "#",
  },
  {
    title: "Weather App",
    image: "https://via.placeholder.com/300",
    description: "Shows weather data using API",
    tech: ["React", "API"],
    github: "#",
    live: "#",
  },
];

export default function ProjectsGrid() {
  return (
    <section className="projects" id="projects">
      <h2>Projects</h2>
      <div className="projects-grid">
        {projects.map((p, i) => (
          <ProjectCard key={i} {...p} />
        ))}
      </div>
    </section>
  );
}
