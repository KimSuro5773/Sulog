import { FileText } from "lucide-react";

import { PostList } from "@/features/post/components/post-list";
import { getPosts } from "@/features/post/queries";
import { EmptyState } from "@/shared/ui/empty-state";

export async function PostListSection() {
  const posts = await getPosts();

  return (
    <>
      <p className="mt-2 text-caption text-neutral-subtle">
        아티클 {posts.length}개
      </p>
      <section className="mt-10">
        <h2 className="sr-only">아티클 목록</h2>
        {posts.length > 0 ? (
          <PostList posts={posts} />
        ) : (
          <EmptyState
            icon={<FileText />}
            title="아직 발행한 아티클이 없습니다"
            description="첫 글을 준비하고 있습니다. 조금만 기다려 주세요."
            className="py-16"
          />
        )}
      </section>
    </>
  );
}
