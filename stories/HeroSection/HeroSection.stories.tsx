import type { Meta, StoryObj } from "@storybook/react";
import { HeroSection } from "./HeroSection";

const meta: Meta<typeof HeroSection> = {
  title: "Components/StageReady/HeroSection",
  component: HeroSection,
  parameters: {
    layout: "fullscreen",
  },
  tags: ["autodocs"],
  argTypes: {
    title: {
      control: "text",
      description: "Main title of the hero section",
    },
    description: {
      control: "text",
      description: "Description text below the title",
    },
    buttons: {
      control: "object",
      description: "Array of button objects with href, label, and theme",
    },
    imageHref: {
      control: "text",
      description: "URL of the hero image (optional)",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    title: "Master Your Pitch. Anywhere. Anytime.",
    description:
      "StageReady by SopranoAI leverages cutting-edge AI technology to transform your presentation preparation into a seamless, effective experience. Practice, refine, and perfect your message with instant feedback, anywhere your busy life takes you.",
    buttons: [
      { href: "/get-started", label: "Request Demo", theme: "primary" },
      { href: "/learn-more", label: "Go to Soprano Suit", theme: "secondary" },
    ],
    imageHref: "https://picsum.photos/592/592?random=2",
  },
};
