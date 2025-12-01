import * as React from "react";
import { Heading, Text } from "../Typography";
import ArrowSimpleMedium from "../../public/components/Arrows/ArrowSimpleMedium";
import "./faqsSection.css";

export type FAQItem = {
  number: string;
  question: string;
  answer: string;
};

export type FAQsSectionProps = {
  title: string;
  description: string;
  items: FAQItem[];
  id?: string;
};

export function FAQsSection({
  title,
  description,
  items,
  id = "faqs",
}: FAQsSectionProps) {
  const [expandedFaq, setExpandedFaq] = React.useState<number>(-1);

  return (
    <div id={id} className="faqs-section">
      <div className="app-container faqs-container">
        <div className="faqs-content">
          <div className="faqs-left">
            <Heading
              variant="display-2"
              as="h2"
              className="faqs-title faqs-title-desktop"
            >
              {title}
            </Heading>
            <Heading
              variant="headline-2"
              as="h2"
              className="faqs-title faqs-title-mobile"
            >
              {title}
            </Heading>
            <Text variant="body-2" className="faqs-description">
              {description}
            </Text>
          </div>

          <div className="faqs-right">
            {items.map((faq, index) => (
              <div key={index} className="faq-item">
                <div
                  className="faq-header"
                  onClick={() =>
                    setExpandedFaq(expandedFaq === index ? -1 : index)
                  }
                >
                  <Heading
                    variant="headline-2"
                    weight="semibold"
                    className="faq-number"
                  >
                    {faq.number}
                  </Heading>
                  <Text variant="body-2" as="h3" className="faq-question">
                    {faq.question}
                  </Text>
                  <ArrowSimpleMedium
                    className={`faq-arrow ${expandedFaq === index ? "expanded" : ""}`}
                  />
                </div>
                <div
                  className={`faq-content ${expandedFaq === index ? "expanded" : ""}`}
                >
                  <Text variant="body-2" className="faq-content_text">
                    {faq.answer}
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
