import type { Meta, StoryObj } from "@storybook/react";
import { Text, Heading } from "./index";

const meta: Meta = {
  title: "Typography",
  parameters: {
    layout: "fullscreen",
  },
};

export default meta;

type TextStory = StoryObj<typeof Text>;
type HeadingStory = StoryObj<typeof Heading>;

export const TextVariants: TextStory = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
      <Text variant="body-1">Body 1 - Main body text</Text>
      <Text variant="body-2">Body 1 - Main body text</Text>
      <Text variant="body-3">Body 2 - Secondary body text</Text>
      <Text variant="label-1">Label - Form labels and UI text</Text>
      <Text variant="label-2">Label - Form labels and UI text</Text>
      <Text variant="label-3">Label - Form labels and UI text</Text>
      <Text variant="label-4">Label - Form labels and UI text</Text>
      <Text variant="label-5">Label - Form labels and UI text</Text>
      <Text variant="title-1">Title 1 - 20px medium title text</Text>
      <Text variant="title-2">Title 1 - 20px medium title text</Text>
      <Text variant="title-3">Title 1 - 20px medium title text</Text>
    </div>
  ),
  name: "Text Variants",
};

export const HeadingVariants: HeadingStory = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "1.5rem" }}>
      <Heading variant="display-1" as="h1">
        Display 1 - Hero titles
      </Heading>
      <Heading variant="display-2" as="h1">
        Display 2 - Large display titles
      </Heading>
      <Heading variant="headline-1" as="h1">
        Headline 1 - Main page titles
      </Heading>
      <Heading variant="headline-2" as="h2">
        Headline 2 - Section titles
      </Heading>
      <Heading variant="headline-3" as="h3">
        Headline 3 - Subsection titles
      </Heading>
    </div>
  ),
  name: "Heading Variants",
};
