import type { Media } from "./media";
import type { Project } from "./project";

export interface Creator {
  id: number;
  documentId: string;

  name: string;
  biography?: unknown[];
  avatar?: Media | null;
  projects?: Project[];

  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}
