import * as React from "react";
import { Heading, Text } from "../Typography";
import { LinkButton } from "../LinkButton/linkButton";
import StageReadyLogo from "../../public/components/Logo/StageReadyLogo";
import StageReadyText from "../../public/components/Logo/StageReadyText";
import WhatsappFilled from "../../public/components/Brands/WhatsappFilled";
import InstagramFilled from "../../public/components/Brands/InstagramFilled";
import LinkedinFilled from "../../public/components/Brands/LinkedinFilled";
import "./footerStageReady.css";

export type FooterStageReadySocialLinks = {
  whatsapp: { href: string };
  instagram: { href: string };
  linkedin: { href: string };
};

export type FooterStageReadyMessage = {
  desktop: string;
  mobile: string;
};

export type FooterStageReadyContact = {
  href: string;
  label: string;
};

export type FooterStageReadyLegalLink = {
  href: string;
  label: string;
};

export type FooterStageReadyProps = {
  message: FooterStageReadyMessage;
  contact: FooterStageReadyContact;
  social: FooterStageReadySocialLinks;
  copyright: string;
  legal: FooterStageReadyLegalLink[];
  id?: string;
  onContactClick?: () => void;
};

export function FooterStageReady({
  message,
  contact,
  social,
  copyright,
  legal,
  id = "footer",
  onContactClick,
}: FooterStageReadyProps) {
  return (
    <footer id={id} className="footer-stageready-section">
      <div className="app-container footer-stageready-container">
        <div className="footer-stageready-top">
          <Heading
            variant="display-2"
            as="h2"
            className="footer-stageready-message footer-stageready-message-desktop"
          >
            {message.desktop}
          </Heading>

          <Heading
            variant="headline-2"
            as="h2"
            className="footer-stageready-message footer-stageready-message-mobile"
          >
            {message.mobile}
          </Heading>

          <LinkButton
            href={contact.href}
            label={contact.label}
            color="navy"
            theme="secondary"
            size="small"
            variant="text-only"
            className="footer-stageready-contact-button"
            onClick={(e) => {
              if (onContactClick) {
                e.preventDefault();
                onContactClick();
              }
            }}
          />
        </div>

        <div className="footer-stageready-middle">
          <div className="footer-stageready-logo">
            <StageReadyLogo
              width={48}
              height={48}
              className="footer-stageready-logo-icon"
            />
          </div>
          <div className="footer-stageready-social">
            <LinkButton
              href={social.whatsapp.href}
              target="_blank"
              variant="icon-only"
              size="large"
              theme="tertiary"
              color="navy"
              icon={<WhatsappFilled />}
              className="social-button whatsapp-button"
              ariaLabel="WhatsApp"
            />
            <LinkButton
              href={social.instagram.href}
              target="_blank"
              variant="icon-only"
              size="large"
              theme="tertiary"
              color="navy"
              icon={<InstagramFilled />}
              className="social-button instagram-button"
              ariaLabel="Instagram"
            />
            <LinkButton
              href={social.linkedin.href}
              target="_blank"
              variant="icon-only"
              size="large"
              theme="tertiary"
              color="navy"
              icon={<LinkedinFilled />}
              className="social-button linkedin-button"
              ariaLabel="LinkedIn"
            />
          </div>
        </div>

        <div className="footer-stageready-divider"></div>
        <div className="footer-stageready-mobile-logo">
          <StageReadyLogo
            width={48}
            height={48}
            className="footer-stageready-logo-icon"
          />
        </div>
        <div className="footer-stageready-bottom">
          <div className="footer-stageready-copyright">
            <Text
              variant="label-2"
              className="footer-stageready-copyright-text-mobile"
            >
              {copyright}
            </Text>
          </div>
          <div className="footer-stageready-legal-links">
            {legal.map((link: FooterStageReadyLegalLink, index: number) => (
              <LinkButton
                key={index}
                href={link.href}
                label={link.label}
                variant="text-only"
                size="small"
                theme="tertiary"
                color="navy"
                className="footer-stageready-legal-button"
              />
            ))}
          </div>
        </div>

        <div className="footer-stageready-brand">
          <StageReadyText className="footer-stageready-brand-svg" />
        </div>
      </div>
    </footer>
  );
}
