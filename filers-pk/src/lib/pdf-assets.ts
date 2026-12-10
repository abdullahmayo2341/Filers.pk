// Graphics cropped from the original Filers.pk PDF (see AGENTS.md).
const mods = import.meta.glob<{ url: string }>("../assets/pdf/*.asset.json", {
  eager: true,
  import: "default",
});

export function asset(name: string): string {
  const m = mods[`../assets/pdf/${name}.asset.json`] ?? mods[`../assets/pdf/${name}.png.asset.json`];
  if (!m) throw new Error(`Missing asset ${name}`);
  return m.url;
}
