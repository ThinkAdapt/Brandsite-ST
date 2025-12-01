import type { Meta, StoryObj } from "@storybook/react";
import { BrandsSection } from "./BrandsSection";

const meta: Meta<typeof BrandsSection> = {
  title: "Components/StageReady/BrandsSection",
  component: BrandsSection,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Title text for the brands section",
    },
    items: {
      control: "object",
      description: "Array of brand objects with title and optional logo",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Our Partners",
    items: [
      { title: "Microsoft", logo: "https://picsum.photos/44/44?random=1" },
      { title: "Google", logo: "https://picsum.photos/44/44?random=2" },
      { title: "Apple", logo: "https://picsum.photos/44/44?random=3" },
      { title: "Amazon", logo: "https://picsum.photos/44/44?random=4" },
      { title: "Facebook", logo: "https://picsum.photos/44/44?random=5" },
      { title: "Netflix", logo: "https://picsum.photos/44/44?random=6" },
      { title: "Tesla", logo: "https://picsum.photos/44/44?random=7" },
      { title: "Spotify", logo: "https://picsum.photos/44/44?random=8" },
      { title: "Adobe", logo: "https://picsum.photos/44/44?random=9" },
      { title: "Slack", logo: "https://picsum.photos/44/44?random=10" },
      { title: "Zoom", logo: "https://picsum.photos/44/44?random=11" },
      { title: "Dropbox", logo: "https://picsum.photos/44/44?random=12" },
    ],
  },
};
