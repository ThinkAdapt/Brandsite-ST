import React from "react";
import { LinkButton } from "../LinkButton/linkButton";
import { Button } from "../Button/Button";
import { MenuRegular } from "../../public/components/Menu";
import { TimesRegular } from "../../public/components/General";
import Link from "next/link";
import Text from "../Typography/Text";
import "./stageNavbar.css";
import StageReadyLogo from "../../public/components/Logo/StageReadyLogo";

interface Link {
  title: string;
  url: string;
}

interface ButtonProps {
  url: string;
  label: string;
  target?: "_blank" | "_self" | "_parent" | "_top";
}

interface StageNavbarProps {
  links: Link[];
  buttons: ButtonProps[];
  isExpanded: boolean;
  toggleSidebar: () => void;
  onButtonClick?: (label: string) => void;
}

export function StageNavbar({
  links,
  buttons,
  isExpanded,
  toggleSidebar,
  onButtonClick,
}: StageNavbarProps) {
  return (
    <section className="stage-navbar-wrapper">
      <div className="app-container">
        <nav
          className={`stage-navbar ${isExpanded ? "stage-navbar-expanded" : "stage-navbar-collapsed"}`}
        >
          <div className="navbar-content">
            <div className="top-container-mobile">
              <div className="mobile-logo-container">
                <StageReadyLogo width={28} height={28} />
              </div>
              <div className="mobile-hamburger-container">
                <Button
                  variant="icon-only"
                  color="navy"
                  label={isExpanded ? "Close" : "Open"}
                  icon={
                    isExpanded ? (
                      <TimesRegular width={20} height={20} color="#000274" />
                    ) : (
                      <MenuRegular width={20} height={20} color="#FAFAFA" />
                    )
                  }
                  onClick={toggleSidebar}
                  size="small"
                  theme={isExpanded ? "secondary" : "primary"}
                />
              </div>
            </div>

            <div className="top-container">
              <div className="navbar-left">
                <StageReadyLogo width={28} height={28} />
              </div>

              <div className="navbar-center desktop-menu">
                {links.map((link, index) => (
                  <Link key={index} href={link.url} className="nav-link">
                    <Text as="label" variant="label-2" weight="medium">
                      {link.title}
                    </Text>
                  </Link>
                ))}
              </div>

              <div className="navbar-right desktop-menu">
                {buttons.map((button, index) => (
                  <LinkButton
                    key={index}
                    href={button.url}
                    label={button.label}
                    target={button.url.startsWith('http') ? '_blank' : (button.target || '_self')}
                    color="navy"
                    theme={index === 0 ? "primary" : "secondary"}
                    size="small"
                    variant="text-only"
                    onClick={(e) => {
                      if (onButtonClick && button.label === "Contact Us") {
                        e.preventDefault();
                        onButtonClick(button.label);
                      }
                    }}
                  />
                ))}
              </div>
            </div>

            {isExpanded && (
              <div className="bottom-container-mobile">
                <div className="mobile-menu-links">
                  {links.map((link, index) => (
                    <Link
                      key={index}
                      href={link.url}
                      className="mobile-nav-link"
                      onClick={toggleSidebar}
                    >
                      {link.title}
                    </Link>
                  ))}
                </div>

                <div className="mobile-menu-buttons">
                  {buttons.map((button, index) => (
                    <LinkButton
                      key={index}
                      href={button.url}
                      label={button.label}
                      target={button.url.startsWith('http') ? '_blank' : (button.target || '_self')}
                      color="navy"
                      theme={index === 0 ? "primary" : "secondary"}
                      size="small"
                      variant="text-only"
                      onClick={(e) => {
                        if (onButtonClick && button.label === "Contact Us") {
                          e.preventDefault();
                          onButtonClick(button.label);
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </nav>
      </div>
    </section>
  );
}
