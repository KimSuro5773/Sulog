import { PostListItem, type PostListItemProps } from "./post-list-item";

export type PostListEntry = PostListItemProps & { id: string };

type PostListProps = {
  posts: PostListEntry[];
};

export function PostList({ posts }: PostListProps) {
  return (
    <ul className="flex flex-col gap-10">
      {posts.map(({ id, ...post }) => (
        <li key={id}>
          <PostListItem {...post} />
        </li>
      ))}
    </ul>
  );
}
