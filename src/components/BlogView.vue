<script setup lang="ts">
import { ref, computed, onMounted, watch } from "vue";
import Fuse from "fuse.js";
import Post from "./Post.vue";
import type { PostSummary } from "./blog-types";

const { posts } = defineProps<{ posts: PostSummary[] }>();
const query = ref("");
const inputRef = ref<HTMLInputElement | null>(null);

const fuse = new Fuse(posts, {
  keys: [
    { name: "title", getFn: (post) => post.data.title },
    { name: "description", getFn: (post) => post.data.description },
  ],
  threshold: 0.3,
});

const searchResult = computed(() =>
  query.value.length > 0 ? fuse.search(query.value) : null,
);

onMounted(() => {
  const q = new URLSearchParams(window.location.search).get("q");
  if (!q) return;
  query.value = q;
  setTimeout(() => {
    if (inputRef.value) {
      inputRef.value.selectionStart = inputRef.value.selectionEnd = q.length;
    }
  }, 50);
});

watch(query, (newQuery) => {
  const searchParams = new URLSearchParams(window.location.search);
  if (newQuery.length > 0) searchParams.set("q", newQuery);
  else searchParams.delete("q");
  const qs = searchParams.toString();
  history.replaceState(null, "", qs ? `${window.location.pathname}?${qs}` : window.location.pathname);
});
</script>

<template>
  <input
    type="text"
    name="search"
    id="search"
    placeholder="Search posts"
    autocomplete="off"
    ref="inputRef"
    v-model="query"
    class="w-full px-4 py-2 text-neutral-200 text-lg placeholder:text-neutral-400 bg-neutral-800 rounded-xl focus:outline-none focus:ring-2 focus:ring-themeAccent mb-6"
  />

  <div class="flex flex-col gap-3">
    <div
      v-if="posts.length === 0"
      class="text-3xl text-center text-gray-500 my-10"
    >
      Wow its so empty here &#x1F615;
    </div>

    <template v-else-if="searchResult && searchResult.length > 0">
      <Post
        v-for="result in searchResult"
        :key="`${result.refIndex}-${result.item.id}`"
        :post="result.item"
      />
    </template>
    <template v-else-if="searchResult && searchResult.length === 0">
      <span class="text-(xl neutral-300) p-4">
        No posts found. Maybe try one of these instead?
      </span>
      <Post v-for="post in posts.slice(0, 3)" :key="post.id" :post="post" />
    </template>
    <template v-else>
      <Post v-for="post in posts" :key="post.id" :post="post" />
    </template>
  </div>
</template>
