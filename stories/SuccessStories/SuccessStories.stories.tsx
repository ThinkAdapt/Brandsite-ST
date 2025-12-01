import type { Meta, StoryObj } from "@storybook/react";
import { SuccessStories } from "./SuccessStories";

const meta: Meta<typeof SuccessStories> = {
  title: "Components/StageReady/SuccessStories",
  component: SuccessStories,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SuccessStories>;

export const Default: Story = {
  args: {
    title: "Successful Stories from Our Clients",
    description:
      "See how thousands of professionals have transformed their presentation skills with StageReady's AI-powered coaching.",
    items: [
      {
        text: "StageReady transformed my presentation confidence completely. The AI feedback helped me identify areas I never knew needed improvement.",
        link: {
          text: "Read the complete story",
          url: "#",
        },
        profile: {
          name: "Sarah Johnson",
          company: "Tech Solutions Inc.",
        },
      },
      {
        text: "Our team's presentation quality improved dramatically after using StageReady. The practice sessions were incredibly valuable.",
        link: {
          text: "Read the complete story",
          url: "#",
        },
        profile: {
          name: "Michael Chen",
          company: "Innovation Partners",
        },
      },
    ],
    id: "success-stories",
  },
};
