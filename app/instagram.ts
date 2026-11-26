import { connection } from "next/server";
import type { InstagramPost, PostSlide } from "./posts";

type Asset = {
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
};

type Media = Asset & {
  caption?: string;
  permalink?: string;
  children?: { data?: Asset[] };
};

const categories = { IMAGE: "Foto", VIDEO: "Vídeo", CAROUSEL_ALBUM: "Carrossel" };

function secureUrl(value?: string) {
  const url = URL.parse(value ?? "");
  return url?.protocol === "https:" ? url : undefined;
}

function toSlide(asset: Asset): PostSlide[] {
  const src = secureUrl(asset.media_url)?.href;
  const poster = secureUrl(asset.thumbnail_url)?.href;
  if (asset.media_type === "VIDEO") {
    if (src) return [{ type: "video", src, poster }];
    return poster ? [{ type: "image", src: poster }] : [];
  }
  return src ? [{ type: "image", src }] : [];
}

function splitCaption(caption = "") {
  const text = caption.trim();
  const firstLine = text.split(/\r?\n/, 1)[0];
  const shortHeading = firstLine.match(/^.{1,120}(?=\s)/u)?.[0];
  const title = firstLine.length > 120 && shortHeading ? shortHeading : firstLine;
  return { title, description: text.slice(title.length).trim() };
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

  const endpoint = new URL(`https://graph.facebook.com/${version}/${account}/media`);
  endpoint.searchParams.set("fields", "id,caption,media_type,media_url,thumbnail_url,permalink,children.limit(25){media_type,media_url,thumbnail_url}");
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
      const { title, description } = splitCaption(item.caption);
      const children = item.media_type === "CAROUSEL_ALBUM" ? item.children?.data?.flatMap(toSlide) : undefined;
      const slides = children?.length ? children : toSlide(item);
      return [{
        url: link.href,
        category,
        title: title || "Publicação no Instagram",
        description,
        slides,
        alt: "",
      }];
    });

    return { posts, status: "ready" };
  } catch {
    console.warn("[Instagram] Falha ao consultar o feed.");
    return { posts: [], status: "unavailable" };
  }
}
