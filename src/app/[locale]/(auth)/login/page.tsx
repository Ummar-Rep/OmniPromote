import type { Locale } from "@/i18n/routing";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Field, Input } from "@/components/ui";
import { AuthFrame } from "@/components/AuthFrame";
import { SubmitButton } from "@/components/SubmitButton";
import { Flash } from "@/components/Flash";
import { signIn, signInWithGoogle } from "../actions";

export default async function LoginPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string; ok?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale as Locale);
  const { error, ok } = await searchParams;
  const t = await getTranslations("auth");

  return (
    <AuthFrame label="[ 01 / LOG IN ]" title={t("loginTitle")}>
        <Flash
          error={error ? (error === "invalid" || error === "unconfirmed" ? t(error) : error) : undefined}
          ok={ok === "checkEmail" ? t("checkEmail") : undefined}
        />
        <form action={signIn} className="space-y-4">
          <Field label={t("email")}>
            <Input name="email" type="email" required autoComplete="email" />
          </Field>
          <Field label={t("password")}>
            <Input name="password" type="password" required autoComplete="current-password" />
          </Field>
          <SubmitButton className="w-full">{t("loginButton")}</SubmitButton>
        </form>
        <div className="my-5 flex items-center gap-3 text-xs text-navy-500">
          <span className="h-px flex-1 bg-navy-100" />
          {t("or")}
          <span className="h-px flex-1 bg-navy-100" />
        </div>
        <form action={signInWithGoogle}>
          <SubmitButton variant="secondary" className="w-full">
            {t("google")}
          </SubmitButton>
        </form>
        <p className="mt-6 text-center text-sm text-navy-500">
          {t("noAccount")}{" "}
          <Link href="/signup" className="font-semibold text-navy-900 underline">
            {t("signupButton")}
          </Link>
        </p>
    </AuthFrame>
  );
}
