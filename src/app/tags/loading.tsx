import { TagListFrame } from "./_components/tag-list-frame";
import { TagListSkeleton } from "./_components/tag-list-skeleton";

export default function TagsLoading() {
  return (
    <TagListFrame>
      <TagListSkeleton />
    </TagListFrame>
  );
}
