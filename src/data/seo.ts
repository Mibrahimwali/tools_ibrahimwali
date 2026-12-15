/** Shared canonical and social-preview policy. Preserve clean, existing page URLs. */
export const SITE_URL = "https://tools.ibrahimwali.com";
export const SITE_NAME = "Ibrahim Tools";
export const SOCIAL_IMAGE_WIDTH = 1200;
export const SOCIAL_IMAGE_HEIGHT = 630;
export function socialImagePath(path: string) {
  return `/og/${path === "/" || path === "/404" ? "home" : path.slice(1).replaceAll("/", "--")}.png`;
}
export function socialImageAlt(title: string) {
  return title.replace(/\s*\| Ibrahim Tools$/, "") + " — Ibrahim Tools";
}
export const SEARCH_CRAWLERS = [
  "Googlebot",
  "Bingbot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Applebot",
];
/** Retain the site's existing training-crawler policy independently of search access. */
export const EXISTING_CRAWLERS = [
  "GPTBot",
  "ClaudeBot",
  "Google-Extended",
  "Applebot-Extended",
];
