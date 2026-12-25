import type { ImageMetadata } from "astro";

export type ProjectPlatform = "web" | "mobile";

export interface ProjectScreenshot {
  image: ImageMetadata;
  alt: string;
  caption?: string;
}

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
  cover?: ImageMetadata;
  gallery?: ProjectScreenshot[];
  repoUrl?: string;
  demoUrl?: string;
}
