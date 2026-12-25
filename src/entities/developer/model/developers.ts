import type { Developer } from "./types";

import dev1Photo from "#shared/ui/assets/images/dev-1.jpg";
import dev2Photo from "#shared/ui/assets/images/dev-2.jpg";

export const DEVELOPERS: Developer[] = [
  {
    name: "Артур Кирдяшкин",
    role: "Fullstack",
    avatar: dev1Photo,
    placeholder: "Fullstack",
    tone: "sky",
  },
  {
    name: "Владимир Филатов",
    role: "Fullstack",
    avatar: dev2Photo,
    placeholder: "Fullstack",
    tone: "violet",
  },
];
