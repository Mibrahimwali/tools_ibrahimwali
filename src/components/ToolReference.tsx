import { getAiPrompt } from "../data/ai-prompts";
import { EXTRA_DETAILS } from "../data/extra-tools";
/** Public examples are server rendered; no visitor input is included here. */
export default function ToolReference({ slug }: { slug: string }) {
  const prompt = getAiPrompt(slug),
    detail = EXTRA_DETAILS[slug];
  if (prompt)
    return (
      <section className="content-section tool-reference">
        <span className="eyebrow">See what you will use</span>
        <h2>The prompt, before you personalize it</h2>
        <p>
          Start with this public template. Replace the bracketed fields with
          your context in the workspace, then review the result before opening
          your chosen AI assistant.
        </p>
        <details>
          <summary>Read the complete prompt template</summary>
          <pre>
            <code>{prompt.template}</code>
          </pre>
        </details>
        <p className="helper">
          This is an editable template, not an AI-generated answer. The
          assistant you choose handles execution; no paid AI API is called by
          this site.
        </p>
      </section>
    );
  if (detail)
    return (
      <section className="content-section tool-reference">
        <span className="eyebrow">A concrete starting point</span>
        <h2>Example input and what to check</h2>
        <pre>
          <code>{detail.example}</code>
        </pre>
        <p>{detail.limitation}</p>
        <p className="helper">
          Use the workspace above to process your own input. The example is
          public sample content, not visitor data.
        </p>
      </section>
    );
  return null;
}
