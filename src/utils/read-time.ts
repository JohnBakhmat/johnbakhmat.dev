import getReadingTime from "reading-time";
import type { CollectionEntry } from "astro:content";

type Post = CollectionEntry<"blog">;

export const addReadTimes = (p: Post): Post => ({
  ...p,
  data: {
    ...p.data,
    readingTime: getReadingTime(p.body ?? "").text,
  },
});

export const isPublished = (p: Post): boolean =>
  import.meta.env.PROD ? p.data.draft !== true : true;
