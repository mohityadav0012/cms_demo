import type { Project } from "./project";

export interface Genre {
  id: number;
  documentId: string;

  name: string;
  slug: string;
  projects?: Project[];

  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}
