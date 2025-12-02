import * as React from "react";
import Image from "next/image";
import { Heading, Text } from "../Typography";
import { LinkButton } from "../LinkButton/linkButton";
import "./heroSection.css";

export type HeroButtonProps = {
  href: string;
  label: string;
  theme: "primary" | "secondary";
};

export type HeroSectionProps = {
  title: string;
  description: string;
  buttons: HeroButtonProps[];
  imageHref?: string;
  onButtonClick?: (label: string) => void;
};

export function HeroSection({
  title,
  description,
  buttons,
  imageHref,
  onButtonClick,
}: HeroSectionProps) {
  return (
    <div className="hero-section">
      <div className="app-container hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <Heading
              variant="display-1"
              as="h2"
              className="hero-title hero-title-desktop"
            >
              {title}
            </Heading>
            <Heading
              variant="headline-1"
              as="h2"
              className="hero-title hero-title-mobile"
            >
              {title}
            </Heading>
            <Text
              variant="body-1"
              className="hero-description hero-description-desktop"
            >
              {description}
            </Text>
            <Text
              variant="body-2"
              className="hero-description hero-description-mobile"
            >
              {description}
            </Text>
            <div className="hero-buttons">
              {buttons.map((button, index) => (
                <LinkButton
                  key={index}
                  href={button.href}
                  label={button.label}
                  color="navy"
                  theme={button.theme}
                  size="large"
                  variant="text-only"
                  target={button.href.startsWith('http') ? '_blank' : '_self'}
                  onClick={(e) => {
                    if (onButtonClick && (button.label === "Request Demo" || button.label === "Contact Us")) {
                      e.preventDefault();
                      onButtonClick(button.label);
                    }
                  }}
                />
              ))}
            </div>
          </div>
          <div className="hero-image">
            {imageHref ? (
              <Image
                src={imageHref}
                alt={title}
                width={592}
                height={592}
                className="hero-image-content"
                priority
              />
            ) : (
              <div className="image-placeholder"></div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
