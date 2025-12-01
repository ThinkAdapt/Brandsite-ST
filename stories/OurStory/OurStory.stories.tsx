import type { Meta, StoryObj } from "@storybook/react";
import { OurStory } from "./OurStory";

const meta: Meta<typeof OurStory> = {
  title: "Components/StageReady/OurStory",
  component: OurStory,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof OurStory>;

export const Default: Story = {
  args: {
    title: "Ready to Transform Your Presentations?",
    description:
      "Join thousands of professionals who have already elevated their presentation skills with StageReady. Start your journey to confident, impactful presentations today.",
    id: "our-story",
  },
};
