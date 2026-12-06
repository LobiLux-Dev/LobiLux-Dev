const modules = import.meta.glob('../../assets/tech/*.svg', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

export function getTechIcon(
  assetKey: string | undefined,
  variant: 'mono' | 'color',
): string | undefined {
  if (!assetKey) return undefined;
  return modules[`../../assets/tech/${assetKey}-${variant}.svg`];
}
