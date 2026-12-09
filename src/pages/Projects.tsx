import FeaturedProjects from "../components/Featured Project/FeaturedProjects";
import ProjectCards from "../components/Projects Cards/ProjectCards";
import projectImg from "../assets/DSC_3428.jpg";
import anotherImg from "../assets/DSC_3418.jpg";
import { For } from "solid-js";
import PageTransition from "../PageTransition";

const projects = [
  {
    image: projectImg,
    title: "dEstate: A MERN Full Stack Real Estate Application",
    description:
      "Developed a full-stack web application utilizing MERN stack, featuring user authentication, dynamic routing, and CRUD operations for listings, ensuring a seamless user experience.",
    visitLink: "https://your-live-site.com",
    githubLink: "https://github.com/your-repo",
  },
  {
    image: anotherImg,
    title: "Another Project",
    description: "This is another project description.",
    visitLink: "https://your-second-site.com",
    githubLink: "https://github.com/your-second-repo",
  },
  {
    image: projectImg,
    title: "dEstate: A MERN Full Stack Real Estate Application",
    description:
      "Developed a full-stack web application utilizing MERN stack, featuring user authentication, dynamic routing, and CRUD operations for listings, ensuring a seamless user experience.",
    visitLink: "https://your-live-site.com",
    githubLink: "https://github.com/your-repo",
  },
  {
    image: projectImg,
    title: "dEstate: A MERN Full Stack Real Estate Application",
    description:
      "Developed a full-stack web application utilizing MERN stack, featuring user authentication, dynamic routing, and CRUD operations for listings, ensuring a seamless user experience.",
    visitLink: "https://your-live-site.com",
    githubLink: "https://github.com/your-repo",
  },
  {
    image: anotherImg,
    title: "Another Project",
    description: "This is another project description.",
    visitLink: "https://your-second-site.com",
    githubLink: "https://github.com/your-second-repo",
  },
];

export default function Projects() {
  return (
    <PageTransition>
      <div class="page-layout">
        {/* Header */}
        <header class="mb-5 text-center mobile-single-line-header">
          <h1 class="fw-bold display-5 mb-3">Imagination into Reality</h1>
          <p class="text-muted fs-5">
            Transforming ideas into functional, user-centric applications
            through code.
          </p>
        </header>

        {/* Featured Project-One */}
        <FeaturedProjects />

        {/* Project Cards */}
        <div
          style={{
            display: "grid",
            "grid-template-columns": "repeat(auto-fit, minmax(20rem, 20rem))",
            gap: "42px 44px",
            "justify-content": "center",
            "padding-top": "36px",
          }}
        >
          <For each={projects}>
            {(project) => (
              <ProjectCards
                image={project.image}
                title={project.title}
                description={project.description}
                visitLink={project.visitLink}
                githubLink={project.githubLink}
              />
            )}
          </For>
        </div>
      </div>
    </PageTransition>
  );
}
