type TagListFrameProps = {
  tagCount?: number;
  children: React.ReactNode;
};

export function TagListFrame({ tagCount, children }: TagListFrameProps) {
  return (
    <div className="mx-auto max-w-list px-gutter pt-8 pb-16 tablet:pt-12 desktop:pb-20">
      <header className="flex flex-col gap-2">
        <h1 className="text-title-1 text-neutral">태그</h1>
        {tagCount !== undefined && (
          <p className="text-caption text-neutral-subtle">태그 {tagCount}개</p>
        )}
      </header>
      <div className="mt-12">{children}</div>
    </div>
  );
}
