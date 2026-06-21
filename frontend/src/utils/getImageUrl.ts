import { STRAPI_URL } from "../config/env";
import type { Media } from "../types/media";

export function getImageUrl(
  image?: Media | null,
  format?: string
) {
  const url =
    format && image?.formats?.[format]?.url
      ? image.formats[format].url
      : image?.url;

  if (!url) {
    return null;
  }

  if (url.startsWith("http")) {
    return url;
  }

  return `${STRAPI_URL}${url}`;
}
