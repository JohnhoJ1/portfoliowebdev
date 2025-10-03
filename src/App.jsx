import "./styles.css";
import Header from "./components/Header";
import About from "./components/About";
import ProjectsGrid from "./components/ProjectsGrid";
import Contact from "./components/Contact";

export default function App() {
  return (
    <div>
      <Header />
      <About />
      <ProjectsGrid />
      <Contact />
    </div>
  );
}
