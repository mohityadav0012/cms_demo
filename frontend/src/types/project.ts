import type { Genre } from "./genre";
import type { Creator } from "./creator";
import type { Media } from "./media";

import type {
  PageBuilderBlock,
} from "./dynamic-zone";

export interface Project {
  id: number;

  documentId: string;

  title: string;
  slug: string;

  releaseDate: string;

  createdAt: string;
  updatedAt: string;
  publishedAt: string;

  coverImage?: Media | null;

  genre?: Genre | null;

  castAndcrew?: Creator[];

  pageBuilder?: PageBuilderBlock[];
}
