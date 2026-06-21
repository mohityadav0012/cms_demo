import { STRAPI_URL } from "../config/env";

import type { Creator } from "../types/creator";
import type { Genre } from "../types/genre";
import type { Project } from "../types/project";

import type { StrapiCollectionResponse }
from "../types/api";

const PROJECTS_ENDPOINT =
  `${STRAPI_URL}/api/projects`;
const GENRES_ENDPOINT =
  `${STRAPI_URL}/api/genres`;
const CREATORS_ENDPOINT =
  `${STRAPI_URL}/api/creators`;

const PROJECT_POPULATE =
  "populate[coverImage]=true&populate[genre][populate][projects][populate][coverImage]=true&populate[castAndcrew][populate][avatar]=true&populate[pageBuilder][populate]=*";

const GENRE_POPULATE =
  "populate[projects][populate][coverImage]=true&populate[projects][populate][genre]=true&populate[projects][populate][castAndcrew][populate][avatar]=true";

const CREATOR_POPULATE =
  "populate[avatar]=true&populate[projects][populate][coverImage]=true&populate[projects][populate][genre]=true&populate[projects][populate][castAndcrew][populate][avatar]=true";

async function fetchWithTimeout(
  url: string,
  timeout = 5000
) {
  const controller =
    new AbortController();

  const timeoutId =
    setTimeout(
      () => controller.abort(),
      timeout
    );

  try {
    const response =
      await fetch(url, {
        signal:
          controller.signal,
      });

    return response;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function getProjects():
Promise<StrapiCollectionResponse<Project>> {

  const response =
    await fetchWithTimeout(
      `${PROJECTS_ENDPOINT}?${PROJECT_POPULATE}&sort=releaseDate:desc`
    );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch projects"
    );
  }

  return response.json();
}

export async function getProjectBySlug(
  slug: string
): Promise<Project | null> {

  const response =
    await fetchWithTimeout(
      `${PROJECTS_ENDPOINT}?filters[slug][$eq]=${encodeURIComponent(slug)}&${PROJECT_POPULATE}`
    );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch project by slug"
    );
  }

  const data:
    StrapiCollectionResponse<Project> =
      await response.json();

  return data.data[0] ?? null;
}

export async function getFilteredProjects(
  genre?: string,
  search?: string,
  sort = "releaseDate:desc"
): Promise<
  StrapiCollectionResponse<Project>
> {

  const params =
    new URLSearchParams();

  if (genre) {
    params.set(
      "filters[genre][slug][$eq]",
      genre
    );
  }

  if (search) {
    params.set(
      "filters[title][$containsi]",
      search
    );
  }

  params.set("sort", sort);

  const response =
    await fetchWithTimeout(
      `${PROJECTS_ENDPOINT}?${PROJECT_POPULATE}&${params}`
    );

  if (!response.ok) {
    throw new Error(
      "Failed to fetch projects"
    );
  }

  return response.json();
}

export async function getGenres():
Promise<StrapiCollectionResponse<Genre>> {
  const response =
    await fetchWithTimeout(
      `${GENRES_ENDPOINT}?${GENRE_POPULATE}&sort=name:asc`
    );

  if (!response.ok) {
    throw new Error("Failed to fetch genres");
  }

  return response.json();
}

export async function getGenreBySlug(
  slug: string
): Promise<Genre | null> {
  const response =
    await fetchWithTimeout(
      `${GENRES_ENDPOINT}?filters[slug][$eq]=${encodeURIComponent(slug)}&${GENRE_POPULATE}`
    );

  if (!response.ok) {
    throw new Error("Failed to fetch genre by slug");
  }

  const data:
    StrapiCollectionResponse<Genre> =
      await response.json();

  return data.data[0] ?? null;
}

export async function getCreators():
Promise<StrapiCollectionResponse<Creator>> {
  const response =
    await fetchWithTimeout(
      `${CREATORS_ENDPOINT}?${CREATOR_POPULATE}&sort=name:asc`
    );

  if (!response.ok) {
    throw new Error("Failed to fetch creators");
  }

  return response.json();
}

export async function getCreatorById(
  id: string
): Promise<Creator | null> {
  const response =
    await fetchWithTimeout(
      `${CREATORS_ENDPOINT}?filters[id][$eq]=${encodeURIComponent(id)}&${CREATOR_POPULATE}`
    );

  if (!response.ok) {
    throw new Error("Failed to fetch creator by id");
  }

  const data:
    StrapiCollectionResponse<Creator> =
      await response.json();

  return data.data[0] ?? null;
}
