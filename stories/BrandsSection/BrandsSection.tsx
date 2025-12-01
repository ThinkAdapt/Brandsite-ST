import * as React from "react";
import Image from "next/image";
import { Heading, Text } from "../Typography";
import "./brandsSection.css";

export type BrandItem = {
  title: string;
  logo?: string;
};

export type BrandsSectionProps = {
  title: string;
  items: BrandItem[];
};

export function BrandsSection({ title, items }: BrandsSectionProps) {
  return (
    <div className="brands-section">
      <div className="app-container brands-container">
        <div className="brands-content">
          <Text variant="title-1" weight="regular" className="brands-title">
            {title}
          </Text>
          <div className="brands-carousel">
            <div className="brands-track">
              {items.map((brand, index) => (
                <div key={index} className="brand-item">
                  {brand.logo ? (
                    <Image
                      src={brand.logo}
                      alt={brand.title}
                      width={44}
                      height={44}
                      className="brand-logo-image"
                    />
                  ) : (
                    <div className="brand-logo"></div>
                  )}
                  <Text variant="body-2" as="span">
                    {brand.title}
                  </Text>
                </div>
              ))}
              {items.map((brand, index) => (
                <div key={`duplicate-${index}`} className="brand-item">
                  {brand.logo ? (
                    <Image
                      src={brand.logo}
                      alt={brand.title}
                      width={44}
                      height={44}
                      className="brand-logo-image"
                    />
                  ) : (
                    <div className="brand-logo"></div>
                  )}
                  <Text variant="body-2" as="span">
                    {brand.title}
                  </Text>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
