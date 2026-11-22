export type CoverTone = "empty" | "mist" | "sage" | "terracotta";

const coverToneClass: Record<CoverTone, string> = {
  empty: "bg-primary/5",
  mist: "bg-primary/10",
  sage: "bg-[#a7b8a9]",
  terracotta: "bg-[#c87a58]",
};

export function coverClass(tone: string): string {
  if (tone === "empty" || tone === "mist" || tone === "sage" || tone === "terracotta") {
    return coverToneClass[tone];
  }

  return coverToneClass.empty;
}
