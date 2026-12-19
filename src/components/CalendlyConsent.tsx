"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { useLocale, useLocalizedPath } from "@/i18n/LocaleProvider";

type Props = {
  open: boolean;
  onAccept: () => void;
  onCancel: () => void;
};

/** Asks before anything from Calendly is loaded. Uses the native dialog for focus handling and Escape. */
export function CalendlyConsent({ open, onAccept, onCancel }: Props) {
  const { t } = useLocale();
  const hrefFor = useLocalizedPath();
  const copy = t.contactPage.ways.bookingConsent;
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="consent-dialog"
      aria-labelledby="consent-title"
      onCancel={(event) => {
        event.preventDefault();
        onCancel();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancel();
      }}
    >
      <h2 id="consent-title" className="consent-title">
        {copy.title}
      </h2>
      <p className="consent-body">
        {copy.body}{" "}
        <Link href={hrefFor("/cookies")} className="consent-link">
          {copy.policy}
        </Link>
      </p>
      <div className="consent-actions">
        <button type="button" className="consent-accept" onClick={onAccept}>
          {copy.accept}
        </button>
        <button type="button" className="consent-cancel" onClick={onCancel}>
          {copy.cancel}
        </button>
      </div>
    </dialog>
  );
}
