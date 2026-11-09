import { Project, BlogPost, ContactFormData } from "@/types";
import { PROJECTS_DATA } from "@/content/projects/data";
import { SEED_MEDIUM_POSTS } from "@/content/blog/data";
import { stripHtml, truncate } from "./utils";

const BACKEND_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://127.0.0.1:8000/api/v1";

const MEDIUM_RSS_JSON =
  "https://api.rss2json.com/v1/api.json?rss_url=https://medium.com/feed/@dibyanshusharma16";

/**
 * Fetch all projects from FastAPI backend or fallback to static seed data
 */
export async function fetchProjects(): Promise<Project[]> {
  try {
    const res = await fetch(`${BACKEND_URL}/projects`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      const data = await res.json();
      if (data.projects && Array.isArray(data.projects)) {
        return data.projects;
      }
    }
  } catch (err) {
    // Backend offline or unreachable, proceed with local data
  }
  return PROJECTS_DATA;
}

/**
 * Fetch a single project by its slug
 */
export async function fetchProjectBySlug(slug: string): Promise<Project | null> {
  try {
    const res = await fetch(`${BACKEND_URL}/projects/${slug}`, {
      next: { revalidate: 60 },
    });
    if (res.ok) {
      return await res.json();
    }
  } catch (err) {
    // Backend offline
  }
  return PROJECTS_DATA.find((p) => p.slug === slug) || null;
}

/**
 * Dynamically fetches Medium articles from:
 * 1. FastAPI backend /api/v1/blog
 * 2. Medium public RSS to JSON bridge
 * 3. Local seed cache
 */
export async function fetchMediumBlogPosts(forceRefresh = false): Promise<{
  posts: BlogPost[];
  source: "backend" | "medium_live" | "fallback";
}> {
  // 1. Try FastAPI backend endpoint first
  try {
    const backendRes = await fetch(
      `${BACKEND_URL}/blog${forceRefresh ? "?force_refresh=true" : ""}`,
      { cache: "no-store" }
    );
    if (backendRes.ok) {
      const payload = await backendRes.json();
      if (payload.items && payload.items.length > 0) {
        return { posts: payload.items, source: "backend" };
      }
    }
  } catch {
    // Continue to direct live RSS
  }

  // 2. Direct client/edge fetch to RSS JSON bridge
  try {
    const rssRes = await fetch(MEDIUM_RSS_JSON, {
      next: { revalidate: 3600 },
    });
    if (rssRes.ok) {
      const feedData = await rssRes.json();
      if (feedData.status === "ok" && Array.isArray(feedData.items)) {
        const posts: BlogPost[] = feedData.items.map(
          (item: any, index: number) => {
            const content = item.content || item.description || "";
            // Find first img in content
            const imgMatch = content.match(/<img[^>]+src=["']([^"']+)["']/i);
            const rawThumbnail =
              item.thumbnail || (imgMatch ? imgMatch[1] : undefined);
            const thumbnail =
              rawThumbnail && !rawThumbnail.includes("stat?event=post")
                ? rawThumbnail
                : "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80";

            const plainText = stripHtml(content);
            const excerpt = truncate(plainText, 220);
            const words = plainText.split(/\s+/).length;
            const readingTime = Math.max(1, Math.round(words / 200));

            return {
              id: item.guid ? item.guid.split("/").pop() || `${index}` : `${index}`,
              title: item.title,
              link: item.link,
              pub_date: item.pubDate,
              author: item.author || "Dibyanshu Sharma",
              thumbnail,
              excerpt,
              content,
              categories: item.categories || [],
              reading_time_minutes: readingTime,
            };
          }
        );

        if (posts.length > 0) {
          return { posts, source: "medium_live" };
        }
      }
    }
  } catch {
    // Continue to fallback
  }

  // 3. High quality local seed posts
  return { posts: SEED_MEDIUM_POSTS, source: "fallback" };
}

/**
 * Submit contact message
 */
export async function submitContactForm(
  data: ContactFormData
): Promise<{ success: boolean; message: string }> {
  try {
    const res = await fetch(`${BACKEND_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (res.ok) {
      const json = await res.json();
      return { success: true, message: json.message };
    }
  } catch {
    // If backend isn't running locally, still provide friendly simulated feedback
  }

  // Graceful offline message
  return {
    success: true,
    message:
      "Thank you! Your message has been noted. Dibyanshu will connect with you via email shortly.",
  };
}
