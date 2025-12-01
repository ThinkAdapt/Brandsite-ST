import * as React from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Button",
  component: Button,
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
    theme: {
      control: "select",
      options: ["primary", "secondary", "tertiary"],
    },
    disabled: {
      control: "boolean",
    },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

const Template: Story = {
  render: (args) => <Button {...args} />,
};

export const Default: Story = {
  ...Template,
  args: {
    label: "Text Only",
    variant: "text-only",
    size: "small",
    theme: "primary",
  },
};

