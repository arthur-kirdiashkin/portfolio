export type ProjectPlatform = "web" | "mobile";

export interface Project {
  id: string;
  title: string;
  description: string;
  fullDescription: string;
  role: string;
  year: string;
  highlights: string[];
  platform: ProjectPlatform;
  stack: string[];
  repoUrl?: string;
  demoUrl?: string;
}
