import preview from "#.storybook/preview";
import { sampleThumbnail } from "@/stories/sample-thumbnail";

import { Thumbnail } from "./thumbnail";

const meta = preview.meta({
  title: "Components/Thumbnail",
  component: Thumbnail,
  tags: ["autodocs"],
  args: {
    src: sampleThumbnail,
  },
  argTypes: {
    src: { control: "text" },
  },
});

export const Default = meta.story({});

export const WithoutImage = meta.story({
  args: { src: undefined },
});

export const ImageError = meta.story({
  args: { src: "/not-found-thumbnail.png" },
});

export const OnMobile = meta.story({
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story: "모바일에서는 부모 너비를 채우고 3:2 비율로 보입니다.",
      },
    },
  },
  globals: {
    viewport: { value: "mobile2", isRotated: false },
  },
  render: () => (
    <div className="flex flex-col gap-4">
      <Thumbnail src={sampleThumbnail} />
      <Thumbnail />
    </div>
  ),
});

export const FullWidth = meta.story({
  parameters: {
    controls: { disable: true },
    docs: {
      description: {
        story:
          '부모 너비를 채우고 16:9 비율로 보입니다. `sizes`는 꼭 넘겨야 하며, `sizes="auto"`를 지원하지 않는 브라우저가 이 값으로 이미지 크기를 고릅니다.',
      },
    },
  },
  render: () => (
    <div className="flex flex-wrap gap-4">
      <div className="w-84">
        <Thumbnail src={sampleThumbnail} fullWidth sizes="336px" />
      </div>
      <div className="w-84">
        <Thumbnail fullWidth sizes="336px" />
      </div>
    </div>
  ),
});
