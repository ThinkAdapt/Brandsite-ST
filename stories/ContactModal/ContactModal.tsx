"use client";

import * as React from "react";

import { Heading, Text } from "../Typography";

import CheckCircleFilled from "../../public/components/General/CheckCircleFilled";
import TimesRegular from "../../public/components/General/TimesRegular";

import "./contactModal.css";

import { Button } from "../Button/Button";

import { Input } from "../Input/Input";

import { BottomSheet } from "../BottomSheet/BottomSheet";

type ContactContent = {
  heading: string;
  description: string;
  points: string[];
  submitLabel?: string;
};

type Props = {
  open: boolean;
  onClose: () => void;
  content: ContactContent;
  onSuccess?: (message: string) => void;
};

export default function ContactModal({
  open,
  onClose,
  content,
  onSuccess,
}: Props) {
  const dialogRef = React.useRef<HTMLDialogElement>(null);

  const [isMobile, setIsMobile] = React.useState(
    typeof window !== "undefined" &&
      window.matchMedia("(max-width: 1023px)").matches,
  );

  const [mounted, setMounted] = React.useState(false);

  const [submitStatus, setSubmitStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");

  const [submitMessage, setSubmitMessage] = React.useState<string>("");

  React.useEffect(() => {
    setMounted(true);
    const mql = window.matchMedia("(max-width: 1023px)");
    const update = () => setIsMobile(mql.matches);
    update();
    mql.addEventListener?.("change", update);
    return () => mql.removeEventListener?.("change", update);
  }, []);

  React.useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isMobile) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open, isMobile]);

  const FormContent = (
    <form
      className="contact-form"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const data = new FormData(form);

        try {
          setSubmitStatus("loading");
          setSubmitMessage("");

          const res = await fetch("/api/contact", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              firstName: data.get("firstName"),
              lastName: data.get("lastName"),
              email: data.get("email"),
              phone: data.get("phone"),
              company: data.get("company"),
              size: data.get("size"),
              message: data.get("message"),
            }),
          });

          const json = await res.json().catch(() => ({}));

          if (res.ok && (json.ok === undefined || json.ok === true)) {
            setSubmitStatus("success");
            setSubmitMessage("Mesajınız gönderildi. Teşekkürler!");
            form.reset();
            onSuccess?.("Message sent successfully.");
            onClose();
          } else {
            setSubmitStatus("error");
            setSubmitMessage("Gönderim başarısız. Lütfen tekrar deneyin.");
          }
        } catch (err) {
          setSubmitStatus("error");
          setSubmitMessage(
            "Gönderim sırasında bir hata oluştu. Lütfen tekrar deneyin.",
          );
        }
      }}
    >
      <div className="contact-grid">
        <Input
          name="firstName"
          label="First Name"
          floatingLabel="First Name"
          required
        />

        <Input
          name="lastName"
          label="Last Name"
          floatingLabel="Last Name"
          required
        />
      </div>

      <Input
        name="email"
        label="Business Email"
        floatingLabel="Business Email"
        type="email"
        required
      />

      <Input
        name="phone"
        label="Phone Number (optional)"
        floatingLabel="Phone Number (optional)"
      />

      <Input
        name="company"
        label="Company Name"
        floatingLabel="Company Name"
        required
      />

      <Input
        name="size"
        label="Company Size"
        floatingLabel="Company Size"
      />

      <textarea
        name="message"
        className="textarea"
        placeholder="How can we help you?"
        rows={4}
      />

      <label className="checkbox">
        <input type="checkbox" required />
        <span>I agree to the processing of my data for contact purposes.</span>
      </label>

      <Button
        type="submit"
        label={
          submitStatus === "loading"
            ? "Sending..."
            : content?.submitLabel || "Get Started"
        }
        color="navy"
        theme="primary"
        size="large"
        disabled={submitStatus === "loading"}
      />
    </form>
  );

  const LeftContent = (
    <div className="contact-modal__left">
      <Heading variant="display-2" as="h2">
        {content.heading}
      </Heading>
      <Text variant="body-1">{content.description}</Text>

      <ul className="contact-points">
        {content.points?.slice(0, 3).map((pt, idx) => (
          <li key={idx}>
            <CheckCircleFilled width={24} height={24} />
            <span>{pt}</span>
          </li>
        ))}
      </ul>
    </div>
  );

  if (!mounted) return null;

  if (isMobile) {
    if (!open) return null;
    return (
      <BottomSheet isOpen={open} onClose={onClose} bottomSheetText="">
        <Heading variant="display-2" as="h2">
          {content.heading}
        </Heading>
        <Text variant="body-1">{content.description}</Text>
        <ul className="contact-points" style={{ marginTop: 12 }}>
          {content.points?.slice(0, 3).map((pt, idx) => (
            <li key={idx}>
              <CheckCircleFilled width={24} height={24} />
              <span>{pt}</span>
            </li>
          ))}
        </ul>
        <div className="contact-separator" />
        {FormContent}
      </BottomSheet>
    );
  }

  if (!open) return null;

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    // If clicking on the backdrop (dialog element itself), close the modal
    if (e.target === dialogRef.current) {
      onClose();
    }
  };

  return (
    <dialog 
      ref={dialogRef} 
      className="contact-modal" 
      onClose={onClose}
      onClick={handleDialogClick}
    >
      <div className="contact-modal__content">
        {LeftContent}
        <div className="contact-modal__right">{FormContent}</div>
      </div>
      <form method="dialog" className="contact-modal__close">
        <Button
          ariaLabel="Close"
          variant="icon-only"
          size="small"
          theme="secondary"
          color="navy"
          icon={<TimesRegular width={24} height={24} />}
          onClick={(e) => {
            e.preventDefault();
            onClose();
          }}
        />
      </form>
    </dialog>
  );
}

