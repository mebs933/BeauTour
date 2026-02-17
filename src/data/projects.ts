export interface Project {
  id: string;
  title: string;
  description: string;
  image: string; // Path relative to /public/projects
  tech: string[];
}

export const projects: Project[] = [
  {
    id: "project-1",
    title: "Project Alpha",
    description: "A futuristic interface for data visualization.",
    image: "/projects/alpha.jpg",
    tech: ["React", "Three.js", "WebGL"],
  },
  {
    id: "project-2",
    title: "Project Beta",
    description: "Immersive 3D audio experience.",
    image: "/projects/beta.jpg",
    tech: ["Next.js", "WebAudio", "GLSL"],
  },
  {
    id: "project-3",
    title: "Project Gamma",
    description: "Generative art platform.",
    image: "/projects/gamma.jpg",
    tech: ["Canvas", "Algorithms", "TypeScript"],
  },
];
