const levelClassNames = [
  "text-body-lg text-neutral-subtle",
  "text-title-4 text-neutral-muted",
  "text-title-2 text-neutral",
  "text-title-1 text-neutral",
  "text-display text-neutral",
];

export function getLevelClassName(postCount: number, maxPostCount: number) {
  const levelCount = levelClassNames.length;
  const level = Math.ceil(
    (postCount * levelCount) / Math.max(maxPostCount, levelCount),
  );

  return levelClassNames[level - 1];
}
