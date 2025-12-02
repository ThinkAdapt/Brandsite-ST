"use client";

import { useState } from "react";

import {
  StageNavbar,
  HeroSection,
  BrandsSection,
  FeaturesSection,
  StepsSection,
  OurStory,
  SuccessStories,
  FAQsSection,
  FooterStageReady,
  ContactModal,
} from "../stories";

import "./stageready.css";

const mockData = {
  navigation: {
    links: [
      { title: "Why StageReady?", url: "#features" },
      { title: "How It Works?", url: "#gallery" },
      { title: "Our Story", url: "#our-story" },
      { title: "Success Stories", url: "#success-stories" },
      { title: "FAQs", url: "#faqs" },
    ],
    buttons: [
      { label: "Contact Us", url: "/us" },
      { label: "Soprano Suit", url: "https://soprano-ai.vercel.app/overview" },
    ],
  },
  hero: {
    title: "Master Your Pitch. Anywhere. Anytime.",
    description:
      "StageReady by SopranoAI leverages cutting-edge AI technology to transform your presentation preparation into a seamless, effective experience. Practice, refine, and perfect your message with instant feedback, anywhere your busy life takes you.",
    buttons: [
      {
        href: "/get-started",
        label: "Request Demo",
        theme: "primary" as const,
      },
      {
        href: "https://soprano-ai.vercel.app/overview",
        label: "Go to Soprano Suit",
        theme: "secondary" as const,
      },
    ],
    imageHref: "/images/stageready-content-1.png",
  },
  brands: {
    title: "Trusted by Global Leaders",
    items: [
      { title: "TechCorp" },
      { title: "BusinessPro" },
      { title: "TargetMax" },
      { title: "StarTech" },
      { title: "WinCorp" },
      { title: "InnovateLab" },
    ],
  },
  features: {
    title: "Why StageReady?",
    description:
      "StageReady revolutionizes your practice routine, making your presentations clear, concise, and compelling.",
    items: [
      {
        title: "Secure & Reliable",
        description:
          "Trust your practice with industry-leading data security and privacy.",
        gridClass: "grid-col-5",
        imageUrl: "/images/stageready-content-2.png",
      },
      {
        title: "AI-Powered Feedback",
        description:
          "Instant, personalized insights help refine your delivery and enhance your message clarity.",
        gridClass: "grid-col-7",
        imageUrl: "/images/stageready-content-3.png",
      },
      {
        title: "Analytics & Insights",
        description:
          "Track progress, identify areas for improvement, and measure your growth.",
        gridClass: "grid-col-8",
        imageUrl: "/images/stageready-content-4.png",
      },
      {
        title: "Mobile Convenience",
        description:
          "Access your practice sessions and feedback on-the-go, anytime and anywhere.",
        gridClass: "grid-col-4",
        imageUrl: "/images/stageready-content-5.png",
      },
    ],
  },
  gallery: {
    title: "How It Works?",
    description:
      "In a easy 4 step structure Stageready by soprano ai could easily be used all the time by all of your employeess.",
    items: [
      {
        title: "1. Lock in Your Focus",
        description:
          "Pick the exact talk—sales pitch, demo, or status update—and the training adapts to that goal.",
        isEmpty: false,
      },
      {
        title: "2. Set Your Audience Persona",
        description:
          "Choose the listener type so the AI throws realistic questions, push-back, and reactions your way.",
        isEmpty: false,
      },
      {
        title: "3. Record & Rehearse",
        description:
          "Capture each run-through in-app, replay instantly, and fine-tune slides and delivery until they flow.",
        isEmpty: false,
      },
      {
        title: "4. Get Smart AI Feedback",
        description:
          "Seconds later, see clear tips on tone, pace, clarity, and filler words to craft a stronger next take.",
        isEmpty: false,
      },
    ],
  },
  ourStory: {
    title: "Our Story",
    description:
      "StageReady emerged from the innovation labs of Soprano AI, driven by a vision to simplify professional communication. Initially focused on pharmaceutical representatives, StageReady has rapidly expanded, now empowering professionals across industries to deliver their best presentations with confidence, precision, and clarity.",
    imageUrl: "/images/stageready-content-6.png",
  },
  successStories: {
    title: "Success Stories",
    description:
      "Hear directly from our satisfied clients who have transformed their communication effectiveness and boosted their professional impact with StageReady.",
    items: [
      {
        text: "StageReady's adaptive coaching turned shy interns into persuasive storytellers. After four weeks, pitch decks flowed, Q&A jitters dissolved, and the board green-lit our proposal with unanimous applause.",
        link: {
          url: "/case-study/sarah-johnson",
          text: "Kiğılı in Soprano Suit",
        },
        profile: { name: "Name", company: "Company" },
      },
      {
        text: "Before StageReady, product demos felt scripted and stiff. The platform's real-time AI objections forced us to improvise; now our team reads buyers effortlessly and demo-to-close conversion climbed from 18 % to 37 %",
        link: { url: "/case-study/michael-chen", text: "Aldo in Soprano Suit" },
        profile: { name: "Name", company: "Company" },
      },
    ],
  },
  faqs: {
    title: "FAQs",
    description:
      "Interested in StageReady? Find answers to your questions here, or contact us directly for more information.",
    items: [
      {
        number: "01",
        question: "How does StageReady benefit my team?",
        answer:
          "StageReady enhances presentation skills rapidly, boosting confidence and effectiveness in professional settings.",
      },
      {
        number: "02",
        question: "Can StageReady be customized for specific industries?",
        answer:
          "Yes, StageReady adapts easily to various professional contexts and needs, ensuring relevance and accuracy.",
      },
      {
        number: "03",
        question: "Is my data secure with StageReady?",
        answer:
          "Absolutely. Your privacy and security are our top priorities, protected by advanced security measures.",
      },
    ],
  },
  footer: {
    message: {
      desktop: "Transform your team's communication today.",
      mobile: "Ready to transform your presentation skills? Let's get started!",
    },
    contact: {
      href: "mailto:hello@stageready.ai",
      label: "Contact Us",
    },
    social: {
      whatsapp: {
        href: "https://wa.me/905551234567",
      },
      instagram: {
        href: "https://instagram.com/stageready.ai",
      },
      linkedin: {
        href: "https://linkedin.com/company/stageready-ai",
      },
    },
    legal: [
      {
        href: "/privacy-policy",
        label: "Privacy Policy",
      },
      {
        href: "/cookie-policy",
        label: "Cookie Policy",
      },
      {
        href: "/terms-of-use",
        label: "Terms of Use",
      },
    ],
    copyright: "All Rights Reserved © Stageready 2025",
  },
};

export default function StageReadyPage() {
  const [isNavbarExpanded, setIsNavbarExpanded] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

  const toggleNavbar = () => {
    setIsNavbarExpanded(!isNavbarExpanded);
  };

  const openContactModal = () => {
    setIsContactModalOpen(true);
  };

  const closeContactModal = () => {
    setIsContactModalOpen(false);
  };

  return (
    <div className="stageready-page">
      <StageNavbar
        links={mockData.navigation.links}
        buttons={mockData.navigation.buttons}
        isExpanded={isNavbarExpanded}
        toggleSidebar={toggleNavbar}
        onButtonClick={openContactModal}
      />

      <HeroSection
        title={mockData.hero.title}
        description={mockData.hero.description}
        buttons={mockData.hero.buttons}
        imageHref={mockData.hero.imageHref}
        onButtonClick={openContactModal}
      />

      {/* <BrandsSection
        title={mockData.brands.title}
        items={mockData.brands.items}
      /> */}

      <FeaturesSection
        title={mockData.features.title}
        description={mockData.features.description}
        items={mockData.features.items}
        id="features"
      />

      <StepsSection
        title={mockData.gallery.title}
        description={mockData.gallery.description}
        items={mockData.gallery.items}
        id="gallery"
      />

      <OurStory
        title={mockData.ourStory.title}
        description={mockData.ourStory.description}
        imageUrl={mockData.ourStory.imageUrl}
        id="our-story"
      />

      <SuccessStories
        title={mockData.successStories.title}
        description={mockData.successStories.description}
        items={mockData.successStories.items}
        id="success-stories"
      />

      <FAQsSection
        title={mockData.faqs.title}
        description={mockData.faqs.description}
        items={mockData.faqs.items}
        id="faqs"
      />

      <FooterStageReady
        message={mockData.footer.message}
        contact={mockData.footer.contact}
        social={mockData.footer.social}
        copyright={mockData.footer.copyright}
        legal={mockData.footer.legal}
        id="footer"
        onContactClick={openContactModal}
      />

      <ContactModal
        open={isContactModalOpen}
        onClose={closeContactModal}
        content={{
          heading: "Get in Touch",
          description:
            "Fill out the form below and we'll get back to you as soon as possible.",
          points: [
            "Fast response time",
            "Expert team support",
            "Custom solutions",
          ],
          submitLabel: "Send Message",
        }}
        onSuccess={(message) => {
          console.log("Success:", message);
        }}
      />
    </div>
  );
}
