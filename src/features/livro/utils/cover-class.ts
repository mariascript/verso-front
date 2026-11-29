export type CoverTone = "empty" | "mist" | "sage" | "terracotta";

const coverToneClass: Record<CoverTone, string> = {
  empty: "bg-primary/5",
  mist: "bg-primary/10",
  sage: "bg-[#a7b8a9]",
  terracotta: "bg-[#c87a58]",
};

/** Capas do catálogo são URLs; os tokens antigos continuam valendo no fallback local. */
export function ehUrlCapa(cover: string): boolean {
  return /^(https?:)?\/\//i.test(cover) || cover.startsWith("/");
}

export function coverClass(tone: string): string {
  if (tone === "empty" || tone === "mist" || tone === "sage" || tone === "terracotta") {
    return coverToneClass[tone];
  }

  return coverToneClass.empty;
}
