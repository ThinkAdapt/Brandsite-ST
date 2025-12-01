import * as React from "react";
import Image from "next/image";
import { Heading, Text } from "../Typography";
import "./featuresSection.css";

export type FeatureItem = {
  title: string;
  description: string;
  gridClass: string;
  imageUrl?: string;
};

export type FeaturesSectionProps = {
  title: string;
  description: string;
  items: FeatureItem[];
  id?: string;
};

export function FeaturesSection({
  title,
  description,
  items,
  id = "features",
}: FeaturesSectionProps) {
  return (
    <div id={id} className="features-section">
      <div className="app-container features-container">
        <div className="features-header">
          <Heading
            variant="display-2"
            as="h2"
            weight="medium"
            className="features-title features-title-desktop"
          >
            {title}
          </Heading>
          <Heading
            variant="headline-2"
            weight="medium"
            as="h2"
            className="features-title features-title-mobile"
          >
            {title}
          </Heading>
          <Text
            variant="body-1"
            className="features-description features-description-desktop"
          >
            {description}
          </Text>
          <Text
            variant="body-2"
            className="features-description features-description-mobile"
          >
            {description}
          </Text>
        </div>
        <div className="features-grid">
          <div className="features-row">
            {items.slice(0, 2).map((feature, index) => (
              <div key={index} className={`feature-card ${feature.gridClass}`}>
                <div className={`feature-image ${feature.imageUrl ? 'has-image' : 'no-image'}`}>
                  {feature.imageUrl && (
                    <Image
                      src={feature.imageUrl}
                      alt={feature.title}
                      width={400}
                      height={200}
                      className="feature-image-content"
                    />
                  )}
                </div>
                <div className="feature-content">
                  <Text variant="title-1" className="feature-title">
                    {feature.title}
                  </Text>
                  <Text variant="body-2" className="feature-description">
                    {feature.description}
                  </Text>

                  <Text variant="title-2" className="feature-title-mobile">
                    {feature.title}
                  </Text>
                  <Text variant="body-3" className="feature-description-mobile">
                    {feature.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
          <div className="features-row">
            {items.slice(2, 4).map((feature, index) => (
              <div
                key={index + 2}
                className={`feature-card ${feature.gridClass}`}
              >
                <div className={`feature-image ${feature.imageUrl ? 'has-image' : 'no-image'}`}>
                  {feature.imageUrl && (
                    <Image
                      src={feature.imageUrl}
                      alt={feature.title}
                      width={400}
                      height={200}
                      className="feature-image-content"
                    />
                  )}
                </div>
                <div className="feature-content">
                  <Text variant="title-1" className="feature-title">
                    {feature.title}
                  </Text>
                  <Text variant="body-2" className="feature-description">
                    {feature.description}
                  </Text>

                  <Text variant="title-2" className="feature-title-mobile">
                    {feature.title}
                  </Text>
                  <Text variant="body-3" className="feature-description-mobile">
                    {feature.description}
                  </Text>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
