import type { Route } from "next";
import Link from "next/link";

import { HomeSection } from "@/components/home/home-section";

export type RecentComment = {
  id: string;
  nickname: string;
  content: string;
  postTitle: string;
  postHref: Route;
};

type RecentCommentsProps = {
  comments: RecentComment[];
};

const commentBoxClassName = "rounded-lg bg-neutral-subtle p-5";

export function RecentComments({ comments }: RecentCommentsProps) {
  if (comments.length === 0) {
    return (
      <HomeSection title="최신 댓글">
        <div className={commentBoxClassName}>
          <p className="py-3 text-center text-body-strong text-neutral">
            아직 댓글이 없습니다
          </p>
        </div>
      </HomeSection>
    );
  }

  return (
    <HomeSection title="최신 댓글">
      <div className={commentBoxClassName}>
        <ul className="flex flex-col gap-5">
          {comments.map(({ id, nickname, content, postTitle, postHref }) => (
            <li key={id} className="flex flex-col gap-1">
              <p className="text-label text-neutral">{nickname}</p>
              <p className="line-clamp-2 text-body text-neutral-muted">
                {content}
              </p>
              <Link
                href={postHref}
                className="self-start text-caption text-neutral-subtle"
              >
                {postTitle}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </HomeSection>
  );
}
