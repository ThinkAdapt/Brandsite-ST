import type { Meta, StoryObj } from "@storybook/react";
import { FAQsSection } from "./FAQsSection";

const meta: Meta<typeof FAQsSection> = {
  title: "Components/StageReady/FAQsSection",
  component: FAQsSection,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FAQsSection>;

export const Default: Story = {
  args: {
    title: "FAQs",
    description:
      "Find answers to common questions about StageReady and how our AI-powered presentation coaching can help you improve your speaking skills.",
    items: [
      {
        number: "01",
        question: "How does StageReady's AI coaching work?",
        answer:
          "StageReady uses advanced AI technology to analyze your presentations in real-time, providing instant feedback on your delivery, pacing, tone, and body language to help you improve continuously.",
      },
      {
        number: "02",
        question: "Can I use StageReady for different types of presentations?",
        answer:
          "Yes! StageReady adapts to various presentation formats including business pitches, academic presentations, sales demos, and public speaking engagements.",
      },
      {
        number: "03",
        question: "Is my presentation data secure and private?",
        answer:
          "Absolutely. We use enterprise-grade security measures to protect your data. Your presentations are encrypted and stored securely, and we never share your content with third parties.",
      },
      {
        number: "04",
        question: "What devices and platforms does StageReady support?",
        answer:
          "StageReady works on desktop computers, tablets, and smartphones. It's compatible with Windows, macOS, iOS, and Android platforms through our web application.",
      },
      {
        number: "05",
        question: "How quickly will I see improvement in my presentations?",
        answer:
          "Most users notice improvements in their confidence and delivery within the first few practice sessions. Significant skill development typically occurs within 2-4 weeks of regular use.",
      },
    ],
    id: "faqs",
  },
};
