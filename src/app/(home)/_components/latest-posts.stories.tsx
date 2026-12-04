import preview from "#.storybook/preview";
import { samplePosts } from "@/stories/sample-posts";

import { LatestPosts } from "./latest-posts";

const meta = preview.meta({
  title: "Home/LatestPosts",
  component: LatestPosts,
  tags: ["autodocs"],
  args: { posts: samplePosts.slice(0, 6) },
  argTypes: {
    posts: { control: false },
  },
  decorators: [
    (Story) => (
      <div className="max-w-176">
        <Story />
      </div>
    ),
  ],
});

export const WithPosts = meta.story();

export const SinglePost = meta.story({
  args: { posts: samplePosts.slice(0, 1) },
});

export const Empty = meta.story({
  args: { posts: [] },
});
