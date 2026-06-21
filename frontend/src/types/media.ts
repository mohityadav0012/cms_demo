export interface MediaFormat {
  url: string;
  width: number;
  height: number;
}

export interface Media {
  id: number;

  documentId: string;

  name: string;

  url: string;

  width: number;
  height: number;

  alternativeText: string | null;
  caption: string | null;

  formats?: Record<string, MediaFormat>;
}