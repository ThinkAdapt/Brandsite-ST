import type { Meta, StoryObj } from "@storybook/react";
import { StageNavbar } from "./StageNavbar";
import { useState } from "react";

const meta: Meta<typeof StageNavbar> = {
  title: "Components/StageReady/StageNavbar",
  component: StageNavbar,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [isExpanded, setIsExpanded] = useState(false);
    const toggleSidebar = () => setIsExpanded(!isExpanded);

    return (
      <StageNavbar
        links={args.links}
        buttons={args.buttons}
        isExpanded={isExpanded}
        toggleSidebar={toggleSidebar}
      />
    );
  },
  args: {
    links: [
      { title: "Why StageReady?", url: "/why" },
      { title: "How It Works?", url: "/work" },
      { title: "Our Story", url: "/story" },
      { title: "Success Stories", url: "/success" },
    ],
    buttons: [
      { label: "Contact Us", url: "/us" },
      { label: "Soprano Suit", url: "/soprano" },
    ],
  },
};
