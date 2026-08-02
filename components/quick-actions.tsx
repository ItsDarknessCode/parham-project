"use client";

import * as React from "react";
import { Share2, UserRoundPlus, QrCode } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/toast";
import { buildVCard, site } from "@/lib/site";
import { haptic } from "@/lib/haptics";
import { QrDialog } from "@/components/qr-dialog";

/**
 * The three things a visitor most likely wants to *do*: save the contact,
 * pass the link on, or show the QR to someone standing next to them.
 */
export function QuickActions() {
  const toast = useToast();
  const [qrOpen, setQrOpen] = React.useState(false);
  const [saving, setSaving] = React.useState(false);

  const handleSaveContact = React.useCallback(() => {
    setSaving(true);
    try {
      const blob = new Blob([buildVCard()], {
        type: "text/vcard;charset=utf-8",
      });
      const href = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = href;
      anchor.download = "parham-moradi.vcf";
      document.body.appendChild(anchor);
      anchor.click();
      anchor.remove();
      // Revoke on the next tick; revoking synchronously can cancel the
      // download on some WebKit builds.
      setTimeout(() => URL.revokeObjectURL(href), 1000);

      haptic("success");
      toast("Contact card downloaded", "success");
    } catch {
      toast("Could not save the contact", "error");
    } finally {
      setSaving(false);
    }
  }, [toast]);

  const handleShare = React.useCallback(async () => {
    const payload = {
      title: site.name,
      text: `${site.name} — ${site.role}`,
      url: site.url,
    };

    // Native sheet on iOS/Android; clipboard everywhere else.
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share(payload);
        haptic("success");
        return;
      } catch (error) {
        // The user dismissing the sheet throws AbortError — that is not a
        // failure and must not raise a toast.
        if ((error as Error)?.name === "AbortError") return;
      }
    }

    try {
      await navigator.clipboard.writeText(site.url);
      haptic("success");
      toast("Link copied to clipboard", "success");
    } catch {
      toast("Sharing is not available here", "error");
    }
  }, [toast]);

  return (
    <>
      <div className="grid w-full grid-cols-3 gap-2.5">
        <Button
          variant="secondary"
          onClick={handleSaveContact}
          disabled={saving}
          aria-label="Save Parham's contact card to your phone"
          className="flex-col !gap-1.5 px-2 py-3.5 text-xs"
        >
          <UserRoundPlus className="size-4.5 text-brand-300" aria-hidden="true" />
          Save
        </Button>

        <Button
          variant="secondary"
          onClick={handleShare}
          aria-label="Share this page"
          className="flex-col !gap-1.5 px-2 py-3.5 text-xs"
        >
          <Share2 className="size-4.5 text-brand-300" aria-hidden="true" />
          Share
        </Button>

        <Button
          variant="secondary"
          onClick={() => setQrOpen(true)}
          aria-label="Show a QR code for this page"
          aria-haspopup="dialog"
          className="flex-col !gap-1.5 px-2 py-3.5 text-xs"
        >
          <QrCode className="size-4.5 text-brand-300" aria-hidden="true" />
          QR
        </Button>
      </div>

      <QrDialog open={qrOpen} onClose={() => setQrOpen(false)} />
    </>
  );
}
