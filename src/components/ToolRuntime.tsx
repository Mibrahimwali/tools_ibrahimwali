import { countryForTool } from "../data/countries";
import TaxCalculator from "./tax/TaxCalculator";
import QrCodeGeneratorTool from "./tools/QrCodeGeneratorTool";
import AiPromptTool from "./tools/AiPromptTool";
import ImageTool from "./ImageTool";
import EverydayTool from "./EverydayTool";
import InvoiceCalculator from "./InvoiceCalculator";
import QuoteCalculator from "./QuoteCalculator";
import MarginCalculator from "./MarginCalculator";
import BreakEvenCalculator from "./BreakEvenCalculator";
import FreelanceRateCalculator from "./FreelanceRateCalculator";
import DiscountStackCalculator from "./DiscountStackCalculator";
import PaymentScheduleCalculator from "./PaymentScheduleCalculator";
import ExtraTool from "./ExtraTool";
import AdditionalTool from "./AdditionalTool";
import { isAiPromptSlug } from "../data/ai-prompts";
export default function ToolRuntime({ slug }: { slug: string }) {
  if (countryForTool(slug)) return <TaxCalculator slug={slug} />;
  if (isAiPromptSlug(slug)) return <AiPromptTool slug={slug} />;
  if (
    [
      "csv-to-json",
      "json-to-csv",
      "markdown-preview",
      "html-entity-encoder-decoder",
      "color-converter",
      "contrast-checker",
      "aspect-ratio-calculator",
    ].includes(slug)
  )
    return <AdditionalTool slug={slug} />;
  if (slug === "qr-code-generator") return <QrCodeGeneratorTool />;
  if (
    [
      "image-compressor",
      "image-resizer",
      "jpg-to-png",
      "png-to-jpg",
      "webp-converter",
    ].includes(slug)
  )
    return <ImageTool slug={slug} />;
  if (
    [
      "word-counter",
      "character-counter",
      "age-calculator",
      "percentage-calculator",
    ].includes(slug)
  )
    return <EverydayTool slug={slug} />;
  if (slug === "invoice-calculator") return <InvoiceCalculator />;
  if (slug === "quote-calculator") return <QuoteCalculator />;
  if (slug === "markup-margin-calculator") return <MarginCalculator />;
  if (slug === "break-even-calculator") return <BreakEvenCalculator />;
  if (slug === "freelance-rate-calculator") return <FreelanceRateCalculator />;
  if (slug === "discount-stack-calculator") return <DiscountStackCalculator />;
  if (slug === "payment-schedule-calculator")
    return <PaymentScheduleCalculator />;
  return <ExtraTool slug={slug} />;
}
