import preview from "#.storybook/preview";
import { samplePosts } from "@/stories/sample-posts";

import { PostList } from "./post-list";

const meta = preview.meta({
  title: "Post/PostList",
  component: PostList,
  tags: ["autodocs"],
  args: { posts: samplePosts },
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

export const Default = meta.story();
