import { personalData } from "@/utils/data/personal-data";

// Newest first. If dev.to is down, the page still renders, just without posts.
export async function getBlogs() {
  try {
    const res = await fetch(`https://dev.to/api/articles?username=${personalData.devUsername}`, {
      next: { revalidate: 86400 },
    });
    if (!res.ok) return [];
    const data = await res.json();
    return data
      .filter((item) => item?.cover_image)
      .sort((a, b) => new Date(b.published_at) - new Date(a.published_at));
  } catch {
    return [];
  }
}
