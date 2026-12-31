import Projects from "../../components/Projects";

export const metadata = {
  title: "Projects | Matthew Arceo",
};

export default function ProjectsPage() {
  return (
    <main>
      <Projects
        heading="Projects"
        intro="Here are personal projects I have designed and developed, including public GitHub work and selected Mac tools."
      />
    </main>
  );
}
