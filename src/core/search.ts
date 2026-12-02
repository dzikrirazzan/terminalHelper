import type { CommandEntry } from "./types.js";

export function getCategories(commands: CommandEntry[]): string[] {
  return [...new Set(commands.map((command) => command.category))].sort((a, b) => a.localeCompare(b));
}

export function filterCommands(commands: CommandEntry[], query: string, category = "all"): CommandEntry[] {
  const normalizedQuery = query.trim().toLowerCase();
  const normalizedCategory = category.trim().toLowerCase();
  const queryTerms = normalizedQuery.split(/\s+/).filter(Boolean);

  return commands.filter((command) => {
    const matchesCategory = normalizedCategory === "all" || command.category.toLowerCase() === normalizedCategory;
    const searchable = [
      command.id,
      command.title,
      command.category,
      command.summary,
      command.notes || "",
      ...command.syntax,
      ...command.tags,
      ...command.examples.flatMap((example) => [example.command, example.explanation])
    ]
      .join(" ")
      .toLowerCase();

    return matchesCategory && queryTerms.every((term) => searchable.includes(term));
  });
}

export function getSearchScore(command: CommandEntry, query: string): number {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return 0;

  const terms = normalizedQuery.split(/\s+/).filter(Boolean);
  const title = command.title.toLowerCase();
  const id = command.id.toLowerCase();
  const category = command.category.toLowerCase();
  const summary = command.summary.toLowerCase();
  const syntax = command.syntax.map((item) => item.toLowerCase());
  const tags = command.tags.map((tag) => tag.toLowerCase());
  const exampleCommands = command.examples.map((example) => example.command.toLowerCase());
  const exampleExplanations = command.examples.map((example) => example.explanation.toLowerCase());
  const notes = command.notes?.toLowerCase() || "";
  const normalizedTitleQuery = normalizedQuery.replace(/\s+/g, " ");
  const phraseBonus = title === normalizedTitleQuery
    ? 150
    : title.includes(normalizedTitleQuery)
      ? 40
      : summary.includes(normalizedTitleQuery)
        ? 20
        : syntax.some((item) => item.includes(normalizedTitleQuery))
          ? 15
          : 0;

  return terms.reduce((score, term) => {
    if (id === term || title === term) return score + 100;
    if (title.startsWith(term)) return score + 60;
    if (id.includes(term)) return score + 45;
    if (title.includes(term)) return score + 35;
    if (category.includes(term)) return score + 20;
    if (summary.includes(term)) return score + 12;
    if (syntax.some((item) => item.includes(term))) return score + 10;
    if (tags.some((tag) => tag.includes(term))) return score + 8;
    if (exampleCommands.some((item) => item.includes(term))) return score + 6;
    if (exampleExplanations.some((item) => item.includes(term))) return score + 4;
    if (notes.includes(term)) return score + 3;
    return score + 1;
  }, phraseBonus);
}
