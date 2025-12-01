import type { Meta, StoryObj } from "@storybook/react";
import { FeaturesSection } from "./FeaturesSection";

const meta: Meta<typeof FeaturesSection> = {
  title: "Components/StageReady/FeaturesSection",
  component: FeaturesSection,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FeaturesSection>;

export const Default: Story = {
  args: {
    title: "Why StageReady?",
    description:
      "StageReady revolutionizes your practice routine, making your presentations clear, concise, and compelling.",
    items: [
      {
        title: "Expert Mentorship",
        description:
          "Work one-on-one with expert mentors to plan your career path",
        gridClass: "grid-col-5",
      },
      {
        title: "Interactive Training",
        description:
          "Develop your skills with interactive trainings and workshops",
        gridClass: "grid-col-7",
      },
      {
        title: "Network Opportunities",
        description:
          "Discover new opportunities and build connections with our extensive network",
        gridClass: "grid-col-8",
      },
      {
        title: "Personal Development",
        description: "Unlock your potential with personal development tools",
        gridClass: "grid-col-4",
      },
    ],
    id: "features",
  },
};
