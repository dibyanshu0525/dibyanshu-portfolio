"use client";

import { useState, useEffect, useCallback } from "react";
import { BlogPost } from "@/types";
import { fetchMediumBlogPosts } from "@/lib/api-client";
import { SEED_MEDIUM_POSTS } from "@/content/blog/data";

export function useMediumBlog() {
  const [posts, setPosts] = useState<BlogPost[]>(SEED_MEDIUM_POSTS);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState<"backend" | "medium_live" | "fallback">("fallback");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const loadPosts = useCallback(async (forceRefresh = false) => {
    setLoading(true);
    try {
      const result = await fetchMediumBlogPosts(forceRefresh);
      setPosts(result.posts);
      setSource(result.source);
    } catch {
      setPosts(SEED_MEDIUM_POSTS);
      setSource("fallback");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadPosts();
  }, [loadPosts]);

  // Extract unique categories
  const categories = [
    "all",
    ...Array.from(new Set(posts.flatMap((p) => p.categories))),
  ];

  const filteredPosts =
    selectedCategory === "all"
      ? posts
      : posts.filter((p) => p.categories.includes(selectedCategory));

  return {
    posts: filteredPosts,
    rawPosts: posts,
    loading,
    source,
    categories,
    selectedCategory,
    setSelectedCategory,
    refreshPosts: () => loadPosts(true),
  };
}
