import * as React from "react";
import Image from "next/image";
import { Heading, Text } from "../Typography";
import "./successStories.css";
import Link from "next/link";

export type SuccessStoryItem = {
  text: string;
  link: {
    text: string;
    url: string;
  };
  profile: {
    name: string;
    company: string;
    imageUrl?: string;
  };
};

export type SuccessStoriesProps = {
  title: string;
  description: string;
  items: SuccessStoryItem[];
  id?: string;
};

export function SuccessStories({
  title,
  description,
  items,
  id = "success-stories",
}: SuccessStoriesProps) {
  return (
    <div id={id} className="success-stories-section">
      <div className="app-container success-stories-container">
        <div className="success-stories-header">
          <Heading
            variant="display-2"
            as="h2"
            className="success-stories-title success-stories-title-desktop"
          >
            {title}
          </Heading>
          <Heading
            variant="headline-2"
            as="h2"
            className="success-stories-title success-stories-title-mobile"
          >
            {title}
          </Heading>
          <Text
            variant="body-1"
            className="success-stories-description success-stories-description-desktop"
          >
            {description}
          </Text>
          <Text
            variant="body-2"
            className="success-stories-description success-stories-description-mobile"
          >
            {description}
          </Text>
        </div>

        <div className="success-stories-content">
          {items.map((story, index) => (
            <div key={index} className="success-story-card">
              <div className="success-story-top">
                <Text variant="body-2" className="success-story-text">
                  {story.text}
                </Text>

                <Text variant="body-3" className="success-story-text-mobile">
                  {story.text}
                </Text>
                <div className="success-story-link">
                  <Link
                    href={story.link.url}
                    className="success-story-link-text"
                  >
                    <Text variant="label-2">{story.link.text}</Text>
                  </Link>

                  <Link
                    href={story.link.url}
                    className="success-story-link-text-mobile"
                  >
                    <Text variant="label-3">{story.link.text}</Text>
                  </Link>
                  <svg
                    className="success-story-arrow"
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                  >
                    <path
                      d="M6 12L10 8L6 4"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </div>
              <div className="success-story-profile">
                <div className="success-story-image">
                  {story.profile.imageUrl && (
                    <Image
                      src={story.profile.imageUrl}
                      alt={story.profile.name}
                      fill
                      className="success-story-image-content"
                    />
                  )}
                </div>
                <div className="success-story-info">
                  <Text variant="body-2" className="success-story-name">
                    {story.profile.name}
                  </Text>
                  <Text
                    variant="title-2"
                    as="label"
                    weight="medium"
                    className="success-story-company"
                  >
                    {story.profile.company}
                  </Text>

                  <Text variant="body-3" className="success-story-name-mobile">
                    {story.profile.name}
                  </Text>
                  <Text
                    variant="label-1"
                    as="label"
                    weight="medium"
                    className="success-story-company-mobile"
                  >
                    {story.profile.company}
                  </Text>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
