import * as React from "react";
import Image from "next/image";
import { Heading, Text } from "../Typography";
import "./ourStory.css";

export type OurStoryProps = {
  title: string;
  description: string;
  imageUrl?: string;
  id?: string;
};

export function OurStory({
  title,
  description,
  imageUrl,
  id = "our-story",
}: OurStoryProps) {
  return (
    <div id={id} className="our-story-section">
      <div className="app-container our-story-container">
        <div className="our-story-content">
          <div className="our-story-text">
            <div className="our-story-text-content">
              <Heading
                variant="display-2"
                as="h2"
                className="our-story-title our-story-title-desktop"
              >
                {title}
              </Heading>
              <Heading
                variant="headline-2"
                as="h2"
                className="our-story-title our-story-title-mobile"
              >
                {title}
              </Heading>
              <Text
                variant="body-1"
                className="our-story-description our-story-description-desktop"
              >
                {description}
              </Text>
              <Text
                variant="body-2"
                className="our-story-description our-story-description-mobile"
              >
                {description}
              </Text>
            </div>
          </div>
          <div className="our-story-image">
            <div className="our-story-image-placeholder">
              {imageUrl && (
                <Image
                  src={imageUrl}
                  alt={title}
                  fill
                  className="our-story-image-content"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
