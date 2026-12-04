import { FileText } from "lucide-react";
import type { Metadata } from "next";

import { PostListScreen } from "@/features/post/components/post-list-screen";
import { EmptyState } from "@/shared/ui/empty-state";

export const metadata: Metadata = {
  title: "아티클",
};

export default function ArticlesPage() {
  return (
    <PostListScreen
      title="아티클"
      description="지금까지 쓴 모든 아티클을 카테고리별로 모아 볼 수 있습니다."
      countLabel="아티클 0개"
      tags={[]}
      posts={[]}
      emptyState={
        <EmptyState
          icon={<FileText />}
          title="아직 발행한 아티클이 없습니다"
          description="첫 글을 준비하고 있습니다. 조금만 기다려 주세요."
          className="py-16"
        />
      }
    />
  );
}
