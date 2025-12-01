import * as React from "react";
import { Heading, Text } from "../Typography";
import "./stepsSection.css";

export type StepItem = {
  title: string;
  description: string;
  isEmpty?: boolean;
  imageUrl?: string;
};

export type StepsSectionProps = {
  title: string;
  description: string;
  items: StepItem[];
  id?: string;
};

export function StepsSection({
  title,
  description,
  items,
  id = "steps",
}: StepsSectionProps) {
  return (
    <div id={id} className="steps-section">
      <div className="app-container steps-container">
        <div className="steps-header">
          <Heading
            variant="display-2"
            as="h2"
            className="steps-title steps-title-desktop"
          >
            {title}
          </Heading>
          <Heading
            variant="headline-2"
            as="h2"
            className="steps-title steps-title-mobile"
          >
            {title}
          </Heading>
          <Text
            variant="body-1"
            className="steps-description steps-description-desktop"
          >
            {description}
          </Text>
          <Text
            variant="body-2"
            className="steps-description steps-description-mobile"
          >
            {description}
          </Text>
        </div>

        <div className="steps-grid">
          <div className="steps-row">
            <div className="step-item empty"></div>
            {items.slice(0, 2).map((item, index) => (
              <div key={index} className="step-item">
                <div className="step-image">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="step-image-content"
                    />
                  )}
                </div>
                <div className="step-content">
                  <Text
                    variant="title-1"
                    weight="medium"
                    className="step-title"
                  >
                    {item.title}
                  </Text>
                  <Text variant="body-2" className="step-description">
                    {item.description}
                  </Text>

                  <Text
                    variant="title-2"
                    weight="medium"
                    className="step-title-mobile"
                  >
                    {item.title}
                  </Text>
                  <Text variant="body-3" className="step-description-mobile">
                    {item.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>

          <div className="steps-row">
            {items.slice(2, 4).map((item, index) => (
              <div key={index + 2} className="step-item">
                <div className="step-image">
                  {item.imageUrl && (
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="step-image-content"
                    />
                  )}
                </div>
                <div className="step-content">
                  <Text
                    variant="title-1"
                    weight="medium"
                    className="step-title"
                  >
                    {item.title}
                  </Text>
                  <Text variant="body-2" className="step-description">
                    {item.description}
                  </Text>

                  <Text
                    variant="title-2"
                    weight="medium"
                    className="step-title-mobile"
                  >
                    {item.title}
                  </Text>
                  <Text variant="body-3" className="step-description-mobile">
                    {item.description}
                  </Text>
                </div>
              </div>
            ))}
            <div className="step-item empty"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
