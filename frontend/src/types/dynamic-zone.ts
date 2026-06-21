import type {Media} from "./media";
export interface RichQuoteBlock {
  id: number;

  __component: "media-blocks.rich-quote";

  quoteText: string;
  author: string;
}

export interface GalleryGridBlock {
  id: number;

  __component: "media-blocks.gallery-grid";

  columns: number;
  images?:Media[];
}

export interface VideoEmbedBlock {
  id: number;

  __component: "media-blocks.video-embed";

  platform: string;
  embedId: string;
  caption: string;
}

export type PageBuilderBlock =
  | RichQuoteBlock
  | GalleryGridBlock
  | VideoEmbedBlock;