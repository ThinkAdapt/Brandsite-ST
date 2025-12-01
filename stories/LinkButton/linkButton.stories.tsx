import type { Meta, StoryObj } from "@storybook/react";
import { LinkButton } from "./linkButton";

const meta: Meta<typeof LinkButton> = {
  title: "Components/LinkButton",
  component: LinkButton,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: "select",
      options: ["text-only", "icon-left", "icon-right", "icon-only"],
    },
    size: {
      control: "select",
      options: ["small", "large"],
    },
    color: {
      control: "select",
      options: ["orange", "navy"],
    },
    theme: {
      control: "select",
      options: ["primary", "secondary", "tertiary"],
    },
    target: {
      control: "select",
      options: ["_self", "_blank", "_parent", "_top"],
    },
    disabled: {
      control: "boolean",
    },
  },
  parameters: {
    layout: "centered",
    docs: {
      description: {
        component: "LinkButton is a styled anchor element that mimics button appearance while maintaining semantic link behavior. It supports various sizes, themes, and color variations.",
      },
    },
  },
};

export default meta;
type Story = StoryObj<typeof LinkButton>;

const Template: Story = {
  render: (args) => <LinkButton {...args} />,
};

export const Default: Story = {
  ...Template,
  args: {
    href: "/dashboard",
    label: "Go to Dashboard",
    variant: "text-only",
    size: "large",
    color: "orange",
    theme: "primary",
    target: "_self",
  },
  parameters: {
    docs: {
      description: {
        story: "Default LinkButton with text-only variant in orange primary theme.",
      },
    },
  },
};
