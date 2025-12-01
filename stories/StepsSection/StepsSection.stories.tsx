import type { Meta, StoryObj } from "@storybook/react";
import { StepsSection } from "./StepsSection";

const meta: Meta<typeof StepsSection> = {
  title: "Components/StageReady/StepsSection",
  component: StepsSection,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof StepsSection>;

export const Default: Story = {
  args: {
    title: "How It Works?",
    description:
      "In a easy 4 step structure StageReady by SopranoAI could easily be used all the time by all of your employees.",
    items: [
      {
        title: "Step 1: Setup",
        description:
          "Quick and easy setup process to get started with StageReady",
        isEmpty: false,
      },
      {
        title: "Step 2: Practice",
        description: "Practice your presentations with AI-powered feedback",
        isEmpty: false,
      },
      {
        title: "Step 3: Analyze",
        description: "Review detailed analytics and improve your performance",
        isEmpty: false,
      },
      {
        title: "Step 4: Present",
        description: "Deliver confident presentations with improved skills",
        isEmpty: false,
      },
    ],
    id: "steps",
  },
};
