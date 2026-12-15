import { renderToString } from "react-dom/server";
import App from "./App";
export { PAGES, CONTENT_DATE, pageDate } from "./data/pages";
export { TOOLS, TOOL_CATEGORIES } from "./data/tools";
export { COUNTRIES, REVIEWED } from "./data/countries";
export { BUSINESS, businessSections } from "./data/business";
export { GUIDES } from "./data/guides";
export function render(path: string) {
  return renderToString(<App path={path} />);
}

export { LEGAL_RESOURCES } from "./data/legal-resources";

export {
  SITE_URL,
  SITE_NAME,
  socialImagePath,
  socialImageAlt,
  SEARCH_CRAWLERS,
  EXISTING_CRAWLERS,
} from "./data/seo";
export { getAiPrompt } from "./data/ai-prompts";
export { EXTRA_DETAILS } from "./data/extra-tools";
