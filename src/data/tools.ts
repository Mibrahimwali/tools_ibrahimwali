import { TAX_TOOLS } from "./tax-tools";
import { EXTRA_TOOLS } from "./extra-tools";
import { AI_PROMPT_TOOLS } from "./ai-prompts";
import type { ComponentType } from "react";

export type ToolCategory =
  | "image"
  | "text"
  | "calculator"
  | "generator"
  | "developer"
  | "seo"
  | "ai"
  | "tax";

export interface ToolFaq {
  question: string;
  answer: string;
}

export interface ToolDefinition {
  slug: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  keywords: string;
  category: ToolCategory;
  icon: string;
  related: string[];
  howTo: string[];
  faqs: ToolFaq[];
  benefits: string[];
  /** Audience / use-case tags (mainly AI prompts). */
  tags?: string[];
}

export const TOOL_CATEGORIES: Record<
  ToolCategory,
  { label: string; blurb: string }
> = {
  tax: {
    label: "Tax & Business",
    blurb:
      "Country income tax, sales tax, VAT and GST calculators, plus practical business-registration guides with official sources.",
  },
  ai: {
    label: "AI Prompts",
    blurb:
      "Editable prompt templates for writing, images, data, teaching, and ops — open in ChatGPT, Claude, Grok, Perplexity, and more.",
  },
  developer: {
    label: "Developer Tools",
    blurb: "Format, encode, hash, and debug without a server.",
  },
  seo: {
    label: "SEO Tools",
    blurb: "Prepare metadata, crawl directives, and campaign links.",
  },
  generator: {
    label: "Generators",
    blurb: "Create assets instantly in your browser.",
  },
  image: {
    label: "Image Tools",
    blurb: "Compress, resize, and convert images privately.",
  },
  text: {
    label: "Text Tools",
    blurb: "Count words and characters for SEO and writing.",
  },
  calculator: {
    label: "Calculators",
    blurb:
      "Invoice, quote, margin, break-even, rate, discount, and payment calculators, plus everyday number tools.",
  },
};

const ORIGINAL_TOOLS: ToolDefinition[] = [
  {
    slug: "qr-code-generator",
    name: "Free QR Code Generator",
    shortName: "QR Code Generator",
    tagline:
      "Create downloadable QR codes for URLs, text, Wi‑Fi, and more — free, private, instant.",
    description:
      "Generate high-quality QR codes online for free. Create QR codes for websites, contact details, and text, then download as PNG. No signup. Files never leave your browser.",
    keywords:
      "qr code generator, free qr code, create qr code, qr code maker, download qr png, online qr generator",
    category: "generator",
    icon: "QrCode",
    related: [
      "image-compressor",
      "image-resizer",
      "word-counter",
      "percentage-calculator",
    ],
    howTo: [
      "Enter a URL or any text you want encoded.",
      "Choose size and error-correction level.",
      "Preview the generated QR code.",
      "Download a crisp PNG ready for print or digital use.",
    ],
    faqs: [
      {
        question: "Is this QR code generator free?",
        answer:
          "Yes. You can create and download unlimited QR codes with no signup, watermark, or account.",
      },
      {
        question: "Do you store my QR data?",
        answer:
          "No. Generation happens entirely in your browser. Nothing is uploaded to a server.",
      },
      {
        question: "Can I use the QR code commercially?",
        answer:
          "Yes. The PNG you download is yours to use on websites, packaging, posters, and business cards.",
      },
    ],
    benefits: [
      "Works offline after the page loads",
      "Print-ready PNG export",
      "No watermarks or redirect service",
    ],
  },
  {
    slug: "image-compressor",
    name: "Free Image Compressor",
    shortName: "Image Compressor",
    tagline:
      "Shrink JPG, PNG, and WebP file size without leaving your browser.",
    description:
      "Compress images online for free. Reduce JPG, PNG, and WebP file sizes for faster websites and emails while keeping visual quality. Private — processing stays on your device.",
    keywords:
      "image compressor, compress jpg, compress png, reduce image size, free image optimizer, compress photo online",
    category: "image",
    icon: "Minimize2",
    related: ["image-resizer", "jpg-to-png", "png-to-jpg", "webp-converter"],
    howTo: [
      "Upload a JPG, PNG, or WebP image.",
      "Choose a quality level (lower = smaller file).",
      "Compare original vs compressed size.",
      "Download the optimized image.",
    ],
    faqs: [
      {
        question: "Will compressing ruin my photo?",
        answer:
          "Mild compression is usually hard to notice. Start around 80% quality and lower only if you need a smaller file.",
      },
      {
        question: "Is my image uploaded to a server?",
        answer:
          "No. Compression runs locally in your browser for privacy and speed.",
      },
      {
        question: "Which formats are supported?",
        answer:
          "JPG/JPEG, PNG, and WebP. Convert formats first if needed using our free converters.",
      },
    ],
    benefits: [
      "Faster page loads and Core Web Vitals",
      "Private local processing",
      "Great before uploading to CMS or email",
    ],
  },
  {
    slug: "image-resizer",
    name: "Free Image Resizer",
    shortName: "Image Resizer",
    tagline:
      "Resize photos to exact pixel dimensions for social, web, and print.",
    description:
      "Resize images online free. Set exact width and height in pixels, keep aspect ratio, and download instantly. Ideal for thumbnails, social banners, and product photos.",
    keywords:
      "image resizer, resize image online, change photo size, resize jpg, resize png, free photo resizer",
    category: "image",
    icon: "Scaling",
    related: ["image-compressor", "jpg-to-png", "png-to-jpg", "webp-converter"],
    howTo: [
      "Upload the image you want to resize.",
      "Enter a new width and/or height.",
      "Keep aspect ratio locked or unlock for custom crop-free stretch.",
      "Download the resized image.",
    ],
    faqs: [
      {
        question: "Can I resize without stretching?",
        answer:
          "Yes. Keep “Lock aspect ratio” on so only one dimension changes and the other scales proportionally.",
      },
      {
        question: "What is a good size for web images?",
        answer:
          "Hero images often work at 1200–1920px wide. Thumbnails are commonly 300–600px. Compress after resizing for best performance.",
      },
    ],
    benefits: [
      "Exact pixel control",
      "Aspect-ratio lock",
      "Pairs perfectly with the image compressor",
    ],
  },
  {
    slug: "jpg-to-png",
    name: "JPG to PNG Converter",
    shortName: "JPG → PNG",
    tagline:
      "Convert JPG/JPEG photos to transparent-friendly PNG in one click.",
    description:
      "Convert JPG to PNG online free. Turn JPEG photos into high-quality PNG files in your browser — no upload to a server, no signup.",
    keywords:
      "jpg to png, jpeg to png, convert jpg to png, jpg to png converter free, change jpeg to png",
    category: "image",
    icon: "ImagePlus",
    related: [
      "png-to-jpg",
      "webp-converter",
      "image-compressor",
      "image-resizer",
    ],
    howTo: [
      "Upload a JPG or JPEG file.",
      "Convert the image, then inspect its PNG preview.",
      "Download the PNG instantly.",
    ],
    faqs: [
      {
        question: "Why convert JPG to PNG?",
        answer:
          "PNG supports lossless storage and transparency, but converting an existing JPEG does not recover lost detail or remove its background.",
      },
      {
        question: "Will the PNG be larger than the JPG?",
        answer:
          "Often yes — PNG is lossless. Use the Image Compressor afterward if you need a smaller file.",
      },
    ],
    benefits: ["Lossless output", "Browser-only conversion", "No watermarks"],
  },
  {
    slug: "png-to-jpg",
    name: "PNG to JPG Converter",
    shortName: "PNG → JPG",
    tagline: "Convert PNG images to smaller JPG files for web and email.",
    description:
      "Convert PNG to JPG online free. Create smaller JPEG files from PNG images with adjustable quality. Private browser conversion — no account required.",
    keywords:
      "png to jpg, png to jpeg, convert png to jpg, png to jpg converter free, change png to jpeg",
    category: "image",
    icon: "ImageMinus",
    related: [
      "jpg-to-png",
      "webp-converter",
      "image-compressor",
      "image-resizer",
    ],
    howTo: [
      "Upload a PNG image.",
      "Pick JPEG quality.",
      "Download the JPG file.",
    ],
    faqs: [
      {
        question: "Does PNG to JPG remove transparency?",
        answer:
          "Yes. JPG does not support transparency. Transparent areas are filled with a solid background color (white by default).",
      },
      {
        question: "When should I use JPG instead of PNG?",
        answer:
          "Use JPG for photos and complex images when you need smaller files and do not need transparency.",
      },
    ],
    benefits: [
      "Smaller photo files",
      "Quality slider",
      "Fast local conversion",
    ],
  },
  {
    slug: "webp-converter",
    name: "WebP to JPG / PNG Converter",
    shortName: "WebP Converter",
    tagline:
      "Convert WebP images to JPG or PNG for apps that need classic formats.",
    description:
      "Convert WebP to JPG or PNG online free. Open modern WebP images in older tools, PowerPoint, and email clients. Conversion happens privately in your browser.",
    keywords:
      "webp to jpg, webp to png, convert webp, webp converter free, webp to jpeg online",
    category: "image",
    icon: "RefreshCw",
    related: ["jpg-to-png", "png-to-jpg", "image-compressor", "image-resizer"],
    howTo: [
      "Upload a WebP image.",
      "Choose JPG or PNG as the output format.",
      "Adjust quality if converting to JPG.",
      "Download the converted file.",
    ],
    faqs: [
      {
        question: "Why can’t I open a WebP file?",
        answer:
          "Some older software and email clients still lack WebP support. Converting to JPG or PNG fixes compatibility.",
      },
      {
        question: "JPG or PNG — which should I pick?",
        answer:
          "Choose JPG for photos (smaller). Choose PNG when you need lossless quality or plan further editing.",
      },
    ],
    benefits: [
      "Fixes WebP compatibility",
      "JPG or PNG output",
      "Private & free",
    ],
  },
  {
    slug: "word-counter",
    name: "Free Word Counter",
    shortName: "Word Counter",
    tagline:
      "Count words, sentences, and reading time for essays, blogs, and SEO copy.",
    description:
      "Free online word counter. Instantly count words, sentences, paragraphs, and estimated reading time. Perfect for students, bloggers, and SEO writers.",
    keywords:
      "word counter, word count tool, count words online, free word counter, essay word count, seo word counter",
    category: "text",
    icon: "WholeWord",
    related: [
      "character-counter",
      "percentage-calculator",
      "age-calculator",
      "qr-code-generator",
    ],
    howTo: [
      "Paste or type your text into the box.",
      "See live word, sentence, and paragraph counts.",
      "Check estimated reading time.",
      "Copy your text when you are done.",
    ],
    faqs: [
      {
        question: "How do you count words?",
        answer:
          "Words are counted as sequences of letters/numbers separated by spaces or punctuation — the same approach most editors use.",
      },
      {
        question: "What is a good blog post word count?",
        answer:
          "Helpful posts often land between 800–2,000 words, but clarity matters more than hitting a magic number.",
      },
    ],
    benefits: [
      "Live counting",
      "Reading-time estimate",
      "Useful for writing drafts",
    ],
  },
  {
    slug: "character-counter",
    name: "Free Character Counter",
    shortName: "Character Counter",
    tagline:
      "Count characters with and without spaces for titles, meta descriptions, and tweets.",
    description:
      "Free character counter online. Count characters with/without spaces, plus words. Ideal for Google title tags (≈60), meta descriptions (≈155), and social captions.",
    keywords:
      "character counter, character count tool, count characters online, meta description length, title tag character count",
    category: "text",
    icon: "Type",
    related: [
      "word-counter",
      "percentage-calculator",
      "qr-code-generator",
      "age-calculator",
    ],
    howTo: [
      "Paste your title, caption, or meta description.",
      "View characters with and without spaces.",
      "Use SEO length hints for titles and descriptions.",
      "Trim until you hit your target.",
    ],
    faqs: [
      {
        question: "How long should a Google title tag be?",
        answer:
          "Aim for about 50–60 characters so the title displays well in search results on most devices.",
      },
      {
        question: "How long should a meta description be?",
        answer:
          "Roughly 140–160 characters is a practical target for snippets, though Google may rewrite them.",
      },
    ],
    benefits: ["With/without spaces", "SEO length guides", "Instant feedback"],
  },
  {
    slug: "age-calculator",
    name: "Age Calculator",
    shortName: "Age Calculator",
    tagline:
      "Calculate exact age in years, months, and days from a date of birth.",
    description:
      "Calculate age in calendar years, months, and days. Choose a date of birth and a reference date, with a clear breakdown and no upload.",
    keywords:
      "age calculator, calculate age, how old am I, exact age calculator, date of birth age, birthday calculator",
    category: "calculator",
    icon: "Cake",
    related: [
      "percentage-calculator",
      "word-counter",
      "character-counter",
      "qr-code-generator",
    ],
    howTo: [
      "Select your date of birth.",
      "Optionally set “as of” a specific date.",
      "See exact years, months, and days.",
      "Compare the calendar breakdown with total elapsed days.",
    ],
    faqs: [
      {
        question: "Does this account for leap years?",
        answer:
          "Yes. Calendar month anniversaries are clamped to the last valid day of each month. February 29 anniversaries use February 28 in non-leap years.",
      },
      {
        question: "Can I calculate age on a past or future date?",
        answer: "Yes. Change the “Age as of” date to compute age on any day.",
      },
    ],
    benefits: ["Calendar Y/M/D breakdown", "Total elapsed days", "No signup"],
  },
  {
    slug: "percentage-calculator",
    name: "Percentage Calculator",
    shortName: "Percentage Calculator",
    tagline:
      "Find percentages, discounts, increases, and “what percent of” in seconds.",
    description:
      "Free percentage calculator for discounts, tips, exam scores, and growth rates. Solve “X% of Y”, percentage change, and reverse percentages instantly.",
    keywords:
      "percentage calculator, percent calculator, discount calculator, what percent of, percentage increase, percentage decrease",
    category: "calculator",
    icon: "Percent",
    related: [
      "invoice-calculator",
      "discount-stack-calculator",
      "markup-margin-calculator",
      "age-calculator",
    ],
    howTo: [
      "Pick a calculation mode (percent of, change, or reverse).",
      "Enter your numbers.",
      "Get the answer instantly.",
      "Copy the result if needed.",
    ],
    faqs: [
      {
        question: "How do I calculate a discount?",
        answer:
          "Use “X% of Y” with the discount percent and original price, then subtract from the original — or use percentage decrease mode.",
      },
      {
        question: "What is percentage change?",
        answer:
          "Percentage change = ((new − old) / old) × 100. Positive means increase; negative means decrease.",
      },
    ],
    benefits: ["Multiple modes", "Discount & tip friendly", "Instant results"],
  },
  {
    slug: "invoice-calculator",
    name: "Invoice Calculator",
    shortName: "Invoice Calculator",
    tagline:
      "Add a service fee and multiple taxes, and see the running total after every line.",
    description:
      "Free invoice calculator for service fees, percent taxes, and fixed charges. Add or remove tax lines, watch the amount after each step, and copy the final total.",
    keywords:
      "invoice calculator, tax calculator, service fee calculator, VAT invoice, add tax to invoice, running total, billing calculator",
    category: "calculator",
    icon: "Receipt",
    related: [
      "quote-calculator",
      "payment-schedule-calculator",
      "percentage-calculator",
      "freelance-rate-calculator",
    ],
    howTo: [
      "Enter the service fee.",
      "Add each tax as a percent or a fixed amount. For a percent, choose the service fee or the current taxed total.",
      "Use Add tax for another line, or remove a line you do not need. Hold the grip to drag a tax up or down.",
      "Read the running total after every step, then copy the invoice total.",
    ],
    faqs: [
      {
        question: "Are percent taxes calculated on the service fee or on the running total?",
        answer:
          "You choose that on each percent line. Service fee keeps 15% of 1,000 at 150, even if another tax was already added. Current total charges the percent on the taxed amount so far. Fixed amounts are added as entered.",
      },
      {
        question: "Can I mix percent taxes and fixed amounts?",
        answer:
          "Yes. Each tax line can be a percent or a fixed amount. Use Add tax to include more lines, hold the grip to drag a line up or down, and remove any line you no longer need.",
      },
      {
        question: "Does this replace an official tax invoice?",
        answer:
          "No. This is a local arithmetic helper for drafting totals. Confirm rates, rounding, and invoice rules with your accountant or tax authority before you bill a client.",
      },
    ],
    benefits: [
      "Running total after every line",
      "Percent or fixed tax lines",
      "Add and remove taxes",
    ],
  },
  {
    slug: "quote-calculator",
    name: "Quote Calculator",
    shortName: "Quote Calculator",
    tagline:
      "Price a quote from quantity, unit price, discounts, and taxes, with a running total after every line.",
    description:
      "Free quote calculator for line items, quantity, unit price, discounts, and taxes. See the amount after every item and copy the quote total.",
    keywords:
      "quote calculator, estimate calculator, quotation calculator, line item quote, quantity times price, quote with tax",
    category: "calculator",
    icon: "ClipboardList",
    related: [
      "invoice-calculator",
      "discount-stack-calculator",
      "markup-margin-calculator",
      "payment-schedule-calculator",
    ],
    howTo: [
      "Add each item with a quantity and unit price.",
      "Apply a percent or amount discount on a line if needed.",
      "Add taxes as a percent of the quote subtotal or of the current taxed total.",
      "Read the running total after every item and tax, then copy the quote total.",
    ],
    faqs: [
      {
        question: "How is each quote line calculated?",
        answer:
          "Each line is quantity times unit price. A percent discount is taken from that line amount. A fixed discount is subtracted from that line. A line stays out of the total until both quantity and unit price are entered.",
      },
      {
        question: "Can tax apply to the quote subtotal or the taxed amount?",
        answer:
          "Yes. Quote subtotal keeps 15% of 1,000 at 150 even if another tax was already added. Current total charges the percent on the amount after earlier taxes.",
      },
      {
        question: "Is this a formal quotation document?",
        answer:
          "No. This is a local arithmetic helper for drafting a quote. Confirm prices, tax, and rounding before you send a quote to a client.",
      },
    ],
    benefits: [
      "Running total after every line",
      "Quantity, price, and discount",
      "Percent or fixed taxes",
    ],
  },
  {
    slug: "markup-margin-calculator",
    name: "Markup and Margin Calculator",
    shortName: "Markup & Margin Calculator",
    tagline:
      "Turn cost into a selling price with markup or a target margin, then see profit after any discount.",
    description:
      "Free markup and margin calculator. Add a markup or set a target margin, apply an optional discount, and see selling price, profit, markup, and margin.",
    keywords:
      "markup calculator, margin calculator, selling price calculator, profit margin, cost plus markup, target margin",
    category: "calculator",
    icon: "TrendingUp",
    related: [
      "break-even-calculator",
      "quote-calculator",
      "discount-stack-calculator",
      "percentage-calculator",
    ],
    howTo: [
      "Enter the cost.",
      "Choose Add a markup or Set a target margin.",
      "Optionally apply a percent or amount discount.",
      "Read selling price, profit, markup, and margin, then copy the result.",
    ],
    faqs: [
      {
        question: "What is the difference between markup and margin?",
        answer:
          "Markup is profit divided by cost. Margin is profit divided by selling price. A 25% markup on a cost of 80 gives a price of 100 and a 20% margin.",
      },
      {
        question: "How is a target margin converted to a price?",
        answer:
          "Price equals cost divided by 1 minus the margin. A 20% margin on a cost of 80 is 80 ÷ 0.80 = 100. The margin must be less than 100%.",
      },
      {
        question: "When is the discount applied?",
        answer:
          "The discount is applied after the marked-up or target-margin price. Profit, markup, and margin then use the discounted price.",
      },
    ],
    benefits: ["Markup or target margin", "Profit after discount", "Live price steps"],
  },
  {
    slug: "break-even-calculator",
    name: "Break-even Calculator",
    shortName: "Break-even Calculator",
    tagline:
      "Add fixed costs, price, and variable cost to see how many units you need to sell to break even.",
    description:
      "Free break-even calculator for fixed costs, unit price, and variable cost. See contribution, units to break even, revenue, and profit at a planned volume.",
    keywords:
      "break even calculator, break-even point, contribution margin, fixed costs, units to break even, sales volume",
    category: "calculator",
    icon: "Scale",
    related: [
      "markup-margin-calculator",
      "freelance-rate-calculator",
      "quote-calculator",
      "percentage-calculator",
    ],
    howTo: [
      "Add each fixed cost as its own line.",
      "Enter the price per unit and the variable cost per unit.",
      "Optionally enter a planned sales volume.",
      "Read contribution, units to break even, and profit at that volume.",
    ],
    faqs: [
      {
        question: "How is the break-even point calculated?",
        answer:
          "Contribution per unit is price minus variable cost. Break-even units equal total fixed costs divided by that contribution, then rounded up to a whole unit.",
      },
      {
        question: "What if price is not higher than variable cost?",
        answer:
          "The business cannot break even. Each extra unit would not cover its own variable cost, so fixed costs would never be recovered.",
      },
      {
        question: "What does planned sales volume show?",
        answer:
          "It shows profit or loss at that unit count: volume times contribution, minus fixed costs. It does not change the break-even point.",
      },
    ],
    benefits: [
      "Multiple fixed-cost lines",
      "Units and revenue to break even",
      "Profit at a planned volume",
    ],
  },
  {
    slug: "freelance-rate-calculator",
    name: "Freelance Rate Calculator",
    shortName: "Freelance Rate Calculator",
    tagline:
      "Turn target income, overhead, a tax buffer, and billable time into a day rate and hourly rate.",
    description:
      "Free freelance rate calculator. Add yearly overhead, an optional tax buffer, billable days, and hours per day to get a day rate and hourly rate.",
    keywords:
      "freelance rate calculator, day rate calculator, hourly rate calculator, billable hours, consulting rate, contractor rate",
    category: "calculator",
    icon: "Briefcase",
    related: [
      "invoice-calculator",
      "quote-calculator",
      "break-even-calculator",
      "markup-margin-calculator",
    ],
    howTo: [
      "Enter the yearly income you want to keep.",
      "Add overhead lines such as tools, insurance, or software.",
      "Optionally add a tax buffer percent, then enter billable days and hours per day.",
      "Read the day rate and hourly rate, then copy the result into a quote or invoice.",
    ],
    faqs: [
      {
        question: "How is the day rate calculated?",
        answer:
          "Target income plus overhead is increased by the tax buffer if you enter one, then divided by billable days. The hourly rate divides that day rate by hours per day.",
      },
      {
        question: "What does the tax buffer do?",
        answer:
          "If you set aside 20% of receipts, the calculator bills enough so that 80% still covers income plus overhead. The buffer must be less than 100%.",
      },
      {
        question: "Should I use calendar days or billable days?",
        answer:
          "Use billable days: the days you expect to invoice. Weekends, holidays, sales time, and admin days should stay out of that count.",
      },
    ],
    benefits: ["Day rate and hourly rate", "Overhead lines", "Optional tax buffer"],
  },
  {
    slug: "discount-stack-calculator",
    name: "Discount Stack Calculator",
    shortName: "Discount Stack Calculator",
    tagline:
      "Apply several percent or amount discounts in order and see the price after every discount.",
    description:
      "Free discount stack calculator. Add percent or fixed discounts, drag to change the order, and see the running price after each discount.",
    keywords:
      "discount calculator, stacked discounts, multiple discounts, percent off, coupon calculator, trade discount",
    category: "calculator",
    icon: "BadgePercent",
    related: [
      "percentage-calculator",
      "quote-calculator",
      "markup-margin-calculator",
      "invoice-calculator",
    ],
    howTo: [
      "Enter the original price.",
      "Add each discount as a percent or a fixed amount.",
      "Hold the grip to drag a discount up or down when order matters.",
      "Read the price after every discount, then copy the final price.",
    ],
    faqs: [
      {
        question: "Does discount order change the total?",
        answer:
          "It can. A percent applies to the current price after earlier discounts. 20% then 50 off 1,000 leaves 750. 50 off then 20% leaves 760.",
      },
      {
        question: "Can I mix percent discounts and fixed amounts?",
        answer:
          "Yes. Each discount line can be a percent of the current price or a fixed amount. Blank lines stay out of the total.",
      },
      {
        question: "How is this different from the percentage calculator?",
        answer:
          "The percentage calculator solves one percent at a time. This page stacks several discounts and shows the price after each one.",
      },
    ],
    benefits: [
      "Running price after every discount",
      "Percent or fixed discounts",
      "Drag to change order",
    ],
  },
  {
    slug: "payment-schedule-calculator",
    name: "Payment Schedule Calculator",
    shortName: "Payment Schedule Calculator",
    tagline:
      "Split an invoice into a deposit and installments, with an optional fee on the remaining balance.",
    description:
      "Free payment schedule calculator. Enter an invoice total, deposit, number of installments, and optional fee to see each payment and the remaining balance.",
    keywords:
      "payment schedule calculator, installment calculator, deposit calculator, payment plan, split invoice, remaining balance",
    category: "calculator",
    icon: "CalendarClock",
    related: [
      "invoice-calculator",
      "quote-calculator",
      "percentage-calculator",
      "freelance-rate-calculator",
    ],
    howTo: [
      "Enter the invoice total.",
      "Enter a deposit as an amount or a percent.",
      "Optionally add a fee percent on the remaining balance.",
      "Enter the number of installments and read each payment.",
    ],
    faqs: [
      {
        question: "How are installments split?",
        answer:
          "The deposit comes off first. Any fee is added to the remaining balance, then that balance is split into equal payments. Leftover cents go on the earliest payments.",
      },
      {
        question: "Can the deposit be a percent of the invoice?",
        answer:
          "Yes. Choose Amount or Percent. A 20% deposit on 1,200 is 240, leaving 960 before any fee or installments.",
      },
      {
        question: "Does this collect payments or send reminders?",
        answer:
          "No. This only drafts the schedule. Use your invoicing or accounting system to collect payments and send reminders.",
      },
    ],
    benefits: [
      "Deposit then installments",
      "Optional fee on the balance",
      "Remaining balance after every payment",
    ],
  },
];

export const TOOLS: ToolDefinition[] = [
  ...ORIGINAL_TOOLS,
  ...EXTRA_TOOLS,
  ...AI_PROMPT_TOOLS,
  ...TAX_TOOLS,
];

export function getTool(slug: string): ToolDefinition | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export function getRelatedTools(slug: string): ToolDefinition[] {
  const tool = getTool(slug);
  if (!tool) return TOOLS.slice(0, 4);
  return tool.related
    .map((s) => getTool(s))
    .filter((t): t is ToolDefinition => Boolean(t));
}

export function toolsByCategory(category: ToolCategory): ToolDefinition[] {
  return TOOLS.filter((t) => t.category === category);
}

export type ToolComponentMap = Record<string, ComponentType>;
