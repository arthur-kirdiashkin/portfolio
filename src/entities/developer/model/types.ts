import type { ImageMetadata } from "astro";

export interface Developer {
  name: string;
  role: string;
  avatar?: ImageMetadata;
  placeholder: string;
  tone: "sky" | "violet";
}
