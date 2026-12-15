import { TOOLS, TOOL_CATEGORIES } from "./tools";
import { GUIDES } from "./guides";
import { AI_PROMPT_TOOLS } from "./ai-prompts";
import { REVIEWED } from "./countries";
import { BUSINESS_PAGES } from "./business";
export const CONTENT_DATE = "2026-12-10";
const toolCount = TOOLS.length;
const aiCount = AI_PROMPT_TOOLS.length;
export const PAGES = [
  {
    path: "/",
    title: "Free Browser Tools & AI Prompts | Ibrahim Tools",
    description: `${toolCount} free tools including ${aiCount} AI prompts for images, writing, social posts, finance, data, teaching, and SEO. Edit placeholders locally, then open ChatGPT, Claude, Grok, or Perplexity.`,
  },
  {
    path: "/search",
    title: "Search Tools & Guides | Ibrahim Tools",
    description:
      "Find the right browser tool, AI prompt, or guide by name, category, or task.",
    noindex: true,
  },
  {
    path: "/blog",
    title: "Practical Tool Guides | Ibrahim Tools",
    description:
      "Clear guides to AI prompts, image formats, writing, JSON, timestamps, metadata, robots.txt, and sitemaps. Examples and limitations for every tool.",
  },
  {
    path: "/about",
    title: "Built by Muhammad Ibrahim | Ibrahim Tools",
    description:
      "Meet Muhammad Ibrahim, the technology executive and builder behind this collection of free browser tools and AI prompt templates. Blockchain, RWA, AI, and software leadership.",
  },
  {
    path: "/privacy",
    title: "Privacy & Local Processing | Ibrahim Tools",
    description:
      "How Ibrahim Tools handles files, text, AI prompt placeholders, external assistant links, favorites, and browser storage. Optional consent-based analytics and clear privacy controls.",
  },
  ...BUSINESS_PAGES,
  ...Object.entries(TOOL_CATEGORIES).map(([slug, c]) => ({
    path: `/category/${slug}`,
    title: `Free ${c.label} | Ibrahim Tools`,
    description:
      c.blurb +
      " Explore working tools, examples, and linked guides. No signup required.",
  })),
  ...TOOLS.map((t) => ({
    path: `/${t.slug}`,
    title:
      t.category === "ai"
        ? `${t.shortName} | Free AI Prompt | Ibrahim Tools`
        : `${t.shortName} — Free Online Tool | Ibrahim Tools`,
    description: t.description,
    keywords: t.keywords,
  })),
  ...GUIDES.map((g) => ({
    path: `/blog/${g.slug}`,
    title: `${g.title} | Ibrahim Tools`,
    description: g.description,
  })),
];
export function pageFor(path: string) {
  return PAGES.find((p) => p.path === path);
}

export function pageDate(path: string) {
  return path.startsWith("/start-business/") ||
    path === "/category/tax" ||
    path.includes("-tax-calculator")
    ? REVIEWED
    : CONTENT_DATE;
}
