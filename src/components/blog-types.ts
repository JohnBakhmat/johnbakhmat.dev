import type { CollectionEntry } from "astro:content";

export type PostSummary = Pick<CollectionEntry<"blog">, "id" | "data">;
