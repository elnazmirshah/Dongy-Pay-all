"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, Lock } from "lucide-react";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useLanguage } from "./LanguageContext";
import { submitWaitlist } from "@/app/_actions/waitlist";
import { isDutchPhone } from "@/lib/phone";

type WaitlistDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

type FormValues = {
  restaurant: string;
  email: string;
  phone: string;
  city: string;
  website: string;
};

type FormState =
  | { kind: "idle" }
  | { kind: "submitting" }
  | { kind: "success" }
  | { kind: "error"; message: string };

export function WaitlistDialog({ open, onOpenChange }: WaitlistDialogProps) {
  const { t, lang } = useLanguage();
  const [state, setState] = useState<FormState>({ kind: "idle" });

  const schema = z.object({
    restaurant: z.string().trim().min(1, t("err_restaurant")).max(200, t("err_restaurant")),
    email: z.string().trim().email(t("err_email")).max(254, t("err_email")),
    phone: z.string().trim().max(30, t("err_phone")).refine(v => !v || isDutchPhone(v), t("err_phone")),
    city: z.string().trim().max(120, t("err_city")),
    website: z.string().max(200),
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { restaurant: "", email: "", phone: "", city: "", website: "" },
  });

  useEffect(() => {
    if (!open) {
      setState({ kind: "idle" });
      reset();
    }
  }, [open, reset]);

  const onSubmit = handleSubmit(async (values) => {
    setState({ kind: "submitting" });
    try {
      const result = await submitWaitlist({
        ...values,
        locale: lang === "NL" ? "nl" : "en",
      });

      if (result.ok) {
        setState({ kind: "success" });
        return;
      }

      if (result.reason === "validation") {
        setState({
          kind: "error",
          message: t("err_validation"),
        });
        return;
      }

      setState({
        kind: "error",
        message: t(result.reason === "rate_limited" ? "err_rate" : result.reason === "preview" ? "err_preview" : "err_server"),
      });
    } catch {
      setState({
        kind: "error",
        message: t("err_server"),
      });
    }
  });

  const isSubmitting = state.kind === "submitting";
  const isSuccess = state.kind === "success";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain bg-popover text-popover-foreground sm:max-w-md">
        <DialogHeader>
          <div className="flex justify-center sm:justify-start">
            <span className="inline-flex items-center rounded-full bg-accent/70 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-primary">
              {t("dlg_eyebrow")}
            </span>
          </div>
          <DialogTitle className="text-2xl font-semibold">{t("dlg_title")}</DialogTitle>
          <DialogDescription>{t("dlg_desc")}</DialogDescription>
        </DialogHeader>

        {isSuccess ? (
          <div className="flex flex-col items-center gap-4 py-4 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Check className="h-6 w-6" strokeWidth={2.2} />
            </div>
            <div className="space-y-1.5">
              <p className="text-lg font-semibold">{t("dlg_success_title")}</p>
              <p className="text-sm text-muted-foreground">{t("dlg_success_body")}</p>
            </div>
            <DialogClose asChild>
              <Button className="btn-premium mt-2 rounded-full px-6">{t("dlg_close")}</Button>
            </DialogClose>
          </div>
        ) : (
          <form onSubmit={onSubmit} className="flex flex-col gap-4" noValidate>
            <div className="hidden" aria-hidden="true"><label htmlFor="waitlist-website">Website</label><input id="waitlist-website" tabIndex={-1} autoComplete="off" {...register("website")} /></div>
            <div className="flex flex-col gap-2">
              <Label htmlFor="waitlist-restaurant">{t("dlg_restaurant")}</Label>
              <Input
                id="waitlist-restaurant"
                className="min-h-11 text-base"
                autoComplete="organization"
                aria-invalid={!!errors.restaurant}
                aria-describedby={errors.restaurant ? "error-restaurant" : undefined}
                required
                {...register("restaurant")}
              />
              {errors.restaurant && (
                <p id="error-restaurant" className="text-sm text-destructive" role="alert">{errors.restaurant.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="waitlist-email">{t("dlg_email")}</Label>
              <Input
                id="waitlist-email"
                type="email"
                className="min-h-11 text-base"
                autoComplete="email"
                aria-invalid={!!errors.email}
                aria-describedby={errors.email ? "error-email" : undefined}
                required
                {...register("email")}
              />
              {errors.email && (
                <p id="error-email" className="text-sm text-destructive" role="alert">{errors.email.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="waitlist-phone">{t("dlg_phone")} ({t("optional")})</Label>
              <Input
                id="waitlist-phone"
                type="tel"
                inputMode="tel"
                className="min-h-11 text-base"
                autoComplete="tel"
                placeholder="+31 6 1234 5678"
                aria-invalid={!!errors.phone}
                aria-describedby={errors.phone ? "error-phone" : undefined}
                {...register("phone")}
              />
              {errors.phone && (
                <p id="error-phone" className="text-sm text-destructive" role="alert">{errors.phone.message}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <Label htmlFor="waitlist-city">{t("dlg_city")} ({t("optional")})</Label>
              <Input
                id="waitlist-city"
                className="min-h-11 text-base"
                autoComplete="address-level2"
                aria-invalid={!!errors.city}
                aria-describedby={errors.city ? "error-city" : undefined}
                {...register("city")}
              />
              {errors.city && (
                <p id="error-city" className="text-sm text-destructive" role="alert">{errors.city.message}</p>
              )}
            </div>

            {state.kind === "error" && (
              <p className="text-sm text-destructive" role="alert">
                {state.message}
              </p>
            )}

            <Button
              type="submit"
              disabled={isSubmitting}
              className="btn-premium mt-2 h-11 w-full rounded-full text-sm font-semibold"
            >
              {isSubmitting ? t("dlg_submitting") : t("dlg_submit")}
            </Button>

            <p className="flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
              <Lock className="h-3.5 w-3.5" strokeWidth={1.8} />
              <span>{t("dlg_privacy")} <a className="underline" href="/privacy" target="_blank" rel="noreferrer">{t("privacy_link")}</a></span>
            </p>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
