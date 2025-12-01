import type { Meta, StoryObj } from "@storybook/react";
import { FooterStageReady } from "./FooterStageReady";

const meta: Meta<typeof FooterStageReady> = {
  title: "Components/StageReady/FooterStageReady",
  component: FooterStageReady,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FooterStageReady>;

export const Default: Story = {
  args: {
    message: {
      desktop: "Ready to Transform Your Presentations?",
      mobile: "Ready to Transform Your Presentations?",
    },
    contact: {
      href: "/contact",
      label: "Get in Touch",
    },
    social: {
      whatsapp: { href: "https://wa.me/1234567890" },
      instagram: { href: "https://instagram.com/stageready" },
      linkedin: { href: "https://linkedin.com/company/stageready" },
    },
    copyright: "© 2024 StageReady. All rights reserved.",
    legal: [
      { href: "/privacy", label: "Privacy Policy" },
      { href: "/terms", label: "Terms of Service" },
      { href: "/cookies", label: "Cookie Policy" },
    ],
    id: "footer",
  },
};
