"use client";

import { startTransition, useActionState, useEffect, useMemo, useState } from "react";
import { unstable_rethrow } from "next/navigation";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, Lock, User } from "lucide-react";
import { useTheme } from "next-themes";
import { UncontrolledMaterialInput } from "@/components/form/UncontrolledFields";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button";
import { login, type LoginState } from "../actions";
import { createLoginSchema, type LoginValues } from "../schema";

/** The server reports its own failures; this adds the case where it can't be reached. */
async function submitLogin(state: LoginState, formData: FormData): Promise<LoginState> {
  try {
    return await login(state, formData);
  } catch (error) {
    // redirect() after a successful login arrives as an error that Next.js must handle.
    unstable_rethrow(error);
    return { error: "loginFailed" };
  }
}

const SUPPORT_EMAIL = "support@globatech.io";

const THEME_STORAGE_KEY = "theme";

let themeToggledThisLoad = false;

const isPageReload = () => {
  const [nav] = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
  return nav?.type === "reload";
};

const currentStoredTheme = (): "light" | "dark" => {
  let stored: string | null = null;
  try {
    stored = localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    stored = null;
  }
  if (stored === "dark" || stored === "light") return stored;
  if (stored === "system") return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
  return "light";
};

/** The sign-in form with its title, for any login page layout. Place it on a bg-card surface. */
export function LoginForm() {
  const { t } = useTranslation("Login");
  const [showPassword, setShowPassword] = useState(false);
  const [{ error: authError }, submitAction, isSubmitting] = useActionState(submitLogin, { error: null });
  const { setTheme } = useTheme();

  useEffect(() => {
    if (themeToggledThisLoad || !isPageReload()) return;
    themeToggledThisLoad = true;
    setTheme(currentStoredTheme() === "dark" ? "light" : "dark");
  }, [setTheme]);

  const loginSchema = useMemo(
    () =>
      createLoginSchema({ usernameRequired: t("usernameRequired"), passwordRequired: t("passwordRequired") }),
    [t]
  );
  const form = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
  });
  const {
    handleSubmit,
    trigger,
    getFieldState,
  } = form;

  // Messages already on screen keep the language they were created in, so re-check those fields when it changes.
  useEffect(() => {
    const invalid = (["username", "password"] as const).filter((name) => getFieldState(name).invalid);
    if (invalid.length > 0) void trigger(invalid);
  }, [t, trigger, getFieldState]);

  const onSubmit = handleSubmit((_values, event) => {
    const formData = new FormData(event?.target as HTMLFormElement);
    startTransition(() => submitAction(formData));
  });

  return (
    <>
      <h2 className="text-heading-1 text-ink">{t("title")}</h2>
      <p className="mb-8 mt-1.5 text-body text-muted-foreground">
        {t("subtitle")}
      </p>

      <FormProvider {...form}>
        {/* `action` covers a submit before the page is interactive; after that, onSubmit validates first. */}
        <form action={submitAction} onSubmit={onSubmit} noValidate className="flex flex-col gap-5">
          <UncontrolledMaterialInput
            name="username"
            id="login-username"
            label={t("username")}
            type="text"
            autoComplete="username"
            icon={<User size={16} />}
            className="h-control-lg"
          />

          <UncontrolledMaterialInput
            name="password"
            id="login-password"
            label={t("password")}
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            icon={<Lock size={16} />}
            invalid={!!authError && !isSubmitting}
            className="h-control-lg"
            endAdornment={
              <button
                type="button"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-pressed={showPassword}
                aria-label={showPassword ? t("hidePassword") : t("showPassword")}
                className="mr-2 flex h-full w-full items-center justify-center rounded-sm text-muted-foreground transition-colors hover:text-brand-teal-text focus-visible:shadow-focus focus-visible:outline-none"
              >
                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            }
          />

          <a
            href={`mailto:${SUPPORT_EMAIL}?subject=Password%20reset`}
            className="-mt-2 self-end text-label text-brand-teal-text hover:underline"
          >
            {t("forgotPassword")}
          </a>

          {authError && !isSubmitting && (
            <p
              role="alert"
              className="rounded-md bg-danger-tint px-3.5 py-2.5 text-label text-danger-text"
            >
              {t(authError)}
            </p>
          )}

          <Button
            type="submit"
            disabled={isSubmitting}
            loading={isSubmitting}
            size="lg"
            className="w-full text-label-lg"
          >
            {t("signIn")}
          </Button>
        </form>
      </FormProvider>

      <p className="mt-6 text-center text-label text-muted-foreground">
        {t("needAccess")}
      </p>
    </>
  );
}
