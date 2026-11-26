import { connection } from "next/server";
import type { InstagramPost } from "./posts";

type Media = {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink?: string;
};

const categories = { IMAGE: "Foto", VIDEO: "Vídeo", CAROUSEL_ALBUM: "Carrossel" };

function secureUrl(value?: string) {
  const url = URL.parse(value ?? "");
  return url?.protocol === "https:" ? url : undefined;
}

export async function getInstagramFeed(): Promise<{ posts: InstagramPost[]; status: "ready" | "unconfigured" | "unavailable" }> {
  await connection();

  const token = process.env.INSTAGRAM_ACCESS_TOKEN?.trim();
  const account = process.env.INSTAGRAM_USER_ID?.trim();
  const version = process.env.INSTAGRAM_API_VERSION?.trim() || "v27.0";
  if (!token || !account) return { posts: [], status: "unconfigured" };
  if (!/^\d+$/.test(account) || !/^v\d+\.\d+$/.test(version)) {
    console.warn("[Instagram] ID de conta ou versão da API inválida.");
    return { posts: [], status: "unavailable" };
  }

  const endpoint = new URL(`https://graph.instagram.com/${version}/${account}/media`);
  endpoint.searchParams.set("fields", "id,caption,media_type,media_url,thumbnail_url,permalink");
  endpoint.searchParams.set("limit", "9");

  try {
    const response = await fetch(endpoint, {
      headers: { Authorization: `Bearer ${token}` },
      next: { revalidate: 900 },
      signal: AbortSignal.timeout(5000),
      redirect: "error",
    });

    if (!response.ok) {
      console.warn(`[Instagram] A API retornou HTTP ${response.status}.`);
      return { posts: [], status: "unavailable" };
    }

    const { data } = await response.json() as { data?: Media[] };
    if (!Array.isArray(data)) throw new Error("Formato inesperado");

    const posts = data.flatMap((item) => {
      const link = secureUrl(item.permalink);
      if (!link || !["www.instagram.com", "instagram.com"].includes(link.hostname)) return [];
      const category = categories[item.media_type] ?? "Publicação";
      const description = item.caption?.trim() ?? "";
      const image = secureUrl(item.media_type === "VIDEO" ? item.thumbnail_url : item.media_url);
      return [{
        url: link.href,
        category,
        title: category + " de @texlabz",
        description,
        image: image?.href,
        alt: "",
      }];
    });

    return { posts, status: "ready" };
  } catch {
    console.warn("[Instagram] Falha ao consultar o feed.");
    return { posts: [], status: "unavailable" };
  }
}
