// A small rule-based parser for the home page demo.
// The version built during the internship used an LLM instead of rules.

export type OrderLine = { item: string; quantity: number; size?: string };
export type Order = { lines: OrderLine[]; deliverTo?: string; when?: string };

const catalogue: { item: string; aliases: string[] }[] = [
  { item: "Ragi laddu", aliases: ["ragi laddu", "ragi laddoo", "ragi ladoo"] },
  { item: "Dry fruit laddu", aliases: ["dry fruit laddu", "dry fruit laddoo", "dry fruit ladoo"] },
  { item: "Garlic idli podi", aliases: ["garlic idli podi", "poondu idli podi", "garlic podi"] },
  { item: "Idli podi", aliases: ["idli podi", "idly podi"] },
  { item: "Masala peanuts", aliases: ["masala peanuts", "masala peanut", "masala kadalai"] },
  { item: "Murukku", aliases: ["murukku", "muruku"] },
];

const words: Record<string, number> = {
  a: 1, an: 1, one: 1, two: 2, three: 3, four: 4, five: 5, six: 6, ten: 10,
  oru: 1, onnu: 1, rendu: 2, moonu: 3, naalu: 4, anju: 5,
};

const days: [RegExp, string][] = [
  [/\b(day after tomorrow)\b/, "Day after tomorrow"],
  [/\b(tomorrow|naalaiku|nalaiku)\b/, "Tomorrow"],
  [/\b(today|innaiku|inniku)\b/, "Today"],
  [/\b(monday|tuesday|wednesday|thursday|friday|saturday|sunday)\b/, ""],
];

const titleCase = (s: string) => s.trim().replace(/\b\w/g, (c) => c.toUpperCase());

export function parseOrder(message: string): Order {
  let text = message.toLowerCase().replace(/\s+/g, " ");
  const order: Order = { lines: [] };

  for (const [pattern, label] of days) {
    const hit = text.match(pattern);
    if (hit) {
      order.when = label || titleCase(hit[1]);
      text = text.replace(new RegExp(`\\b(?:by|on)?\\s*${hit[1]}\\b`), " , ");
      break;
    }
  }

  const place =
    text.match(/\b(?:deliver(?:y)?|send|ship)\b[^,.]*?\bto\s+([a-z][a-z .]*?)(?=\s*(?:,|\.|!|\?|please|pls|$))/) ??
    text.match(/(?:^|,)\s*([a-z][a-z .]*?)\s+ku\b/);
  if (place) {
    order.deliverTo = titleCase(place[1]).replace(/\bRs\b/, "RS");
    const at = place[0].lastIndexOf(place[1]);
    text = text.replace(place[0], `${place[0].slice(0, at)} , `);
  }

  for (const part of text.split(/,|\+|&|\n|\band\b|\bplus\b/)) {
    let rest = part;
    const entry = catalogue.find((c) => c.aliases.some((a) => part.includes(a)));
    if (!entry) continue;

    const size = rest.match(/\b(\d+(?:\.\d+)?)\s*(kg|g)\b/);
    if (size) rest = rest.replace(size[0], " ");

    const digits = rest.match(/\b\d{1,3}\b/);
    const word = rest.split(/\W+/).find((w) => w in words);
    const quantity = digits ? Number(digits[0]) : word ? words[word] : 1;

    const line: OrderLine = { item: entry.item, quantity };
    if (size) line.size = `${size[1]} ${size[2]}`;
    const same = order.lines.find((l) => l.item === line.item && l.size === line.size);
    if (same) same.quantity += quantity;
    else order.lines.push(line);
  }
  return order;
}
