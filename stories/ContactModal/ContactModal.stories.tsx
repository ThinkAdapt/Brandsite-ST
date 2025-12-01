import type { Meta, StoryObj } from "@storybook/react";
import ContactModal from "./ContactModal";
import { useState } from "react";

type ContactContent = {
  heading: string;
  description: string;
  points: string[];
  submitLabel?: string;
};

const meta = {
  title: "Components/ContactModal",
  component: ContactModal,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    open: { control: false, table: { disable: true } },
    onClose: { control: false, table: { disable: true } },
  },
} satisfies Meta<typeof ContactModal>;

export default meta;
type Story = StoryObj<typeof meta>;

const ContactModalWrapper = (args: { content: ContactContent; onSuccess?: (message: string) => void }) => {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button onClick={() => setOpen(true)}>Open Modal</button>
      <ContactModal
        {...args}
        open={open}
        onClose={() => setOpen(false)}
        onSuccess={(message) => {
          console.log("Success:", message);
          setOpen(false);
          args.onSuccess?.(message);
        }}
      />
    </>
  );
};

export const Default: Story = {
  render: (args) => <ContactModalWrapper {...args} />,
  // @ts-expect-error - open and onClose are handled by ContactModalWrapper
  args: {
    content: {
      heading: "Get in Touch",
      description:
        "Fill out the form below and we'll get back to you as soon as possible.",
      points: [
        "Fast response time",
        "Expert team support",
        "Custom solutions",
      ],
      submitLabel: "Send Message",
    },
  },
};

