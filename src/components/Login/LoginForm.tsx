"use client";

import WaveField from "@/components/Login/WaveField";
import { Button } from "@/components/shadcnui/button";
import { Field, FieldError, FieldLabel } from "@/components/shadcnui/field";
import { Input } from "@/components/shadcnui/input";
import { authClient } from "@/lib/authClient";
import { cn } from "@/lib/utils";
import { loginSchema, type LoginValues } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon, LogInIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Controller, useForm } from "react-hook-form";

// Browsers paint their own color on a field they fill in, and do not let a
// background replace it. A large inner shadow covers it with the field's color.
// That color is solid, so that the lines do not run through the text.
const inputClass =
  "h-12 bg-(--field) px-3.5 md:text-base dark:bg-(--field) [--field:var(--background)] md:[--field:var(--card)] dark:[--field:color-mix(in_srgb,white_4.5%,var(--background))] md:dark:[--field:var(--background)] autofill:border-foreground/40 autofill:caret-foreground autofill:inset-shadow-[0_0_0_100vmax_var(--field)] autofill:[-webkit-text-fill-color:var(--foreground)]";

// A glass card that lets the lines show through. White glass cannot be seen on a
// white page, so light mode has a trace of gold and a deeper shadow instead.
// Phones have no room to spare for a card.
const cardClass =
  "md:rounded-2xl md:border md:border-white md:bg-primary/3 md:p-8 md:shadow-[0_24px_48px_-12px_rgb(80_50_0/0.22)] md:ring-1 md:ring-primary/14 md:inset-shadow-[0_1px_0_rgb(255_255_255/0.9)] md:backdrop-blur-[2px] md:backdrop-saturate-200 lg:p-10 md:dark:border-foreground/10 md:dark:bg-card/35 md:dark:shadow-xl md:dark:shadow-black/30 md:dark:ring-0 md:dark:inset-shadow-[0_1px_0_rgb(255_255_255/0.08)] md:dark:backdrop-brightness-175 md:dark:backdrop-saturate-100";

const LoginForm = () => {
  const router = useRouter();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [keyCount, setKeyCount] = useState(0);
  const {
    handleSubmit,
    control,
    setError,
    reset,
    formState: { errors, isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  // Next.js keeps a page in memory after the user leaves it. Without this, the
  // password would still be in the field after logging out.
  useEffect(
    () => () => {
      reset();
      setIsPasswordVisible(false);
    },
    [reset],
  );

  // This calls the API route instead of a Server Action, because Better Auth
  // limits repeated tries only for requests that come from the browser.
  const onSubmit = async (values: LoginValues) => {
    try {
      const { error } = await authClient.signIn.email(values);

      if (error?.status === 401) {
        setError(
          "password",
          { message: "Email or password is wrong" },
          { shouldFocus: true },
        );
        return;
      }

      if (error) {
        setError("root", {
          message:
            error.status === 429 ?
              "Too many tries. Wait a few seconds."
            : "Could not log in. Try again.",
        });
        return;
      }
    } catch {
      setError("root", { message: "No connection to Humspace. Try again." });
      return;
    }

    router.replace("/");
    router.refresh();
  };

  const getButtonText = () => {
    if (isSubmitting) return "Logging in…";
    return isSubmitSuccessful ? "Logged in" : "Log in";
  };

  // Each key press gives the waves a small nudge.
  const nudgeWaves = () => setKeyCount((count) => count + 1);

  return (
    <>
      <WaveField
        isHumming={isSubmitting}
        keyCount={keyCount}
      />

      <div className="flex min-w-0 flex-1 flex-col md:px-6 md:py-9">
        <form
          // Without this, a click before the page is ready would put the
          // password in the address bar.
          method="post"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className={cn(
            "mx-auto w-full max-w-108 px-6 pt-6 pb-24 md:my-auto md:max-w-116",
            cardClass,
          )}>
          <h1 className="mb-7 font-heading text-2xl leading-tight font-semibold tracking-tight md:text-3xl">
            Log in to Humspace
          </h1>

          <Controller
            name="email"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Email</FieldLabel>
                <Input
                  {...field}
                  onChange={(event) => {
                    field.onChange(event);
                    nudgeWaves();
                  }}
                  id={field.name}
                  type="email"
                  autoComplete="username"
                  spellCheck={false}
                  required
                  aria-invalid={fieldState.invalid}
                  aria-describedby={
                    fieldState.invalid ? "email-error" : undefined
                  }
                  className={inputClass}
                />
                {/* Always takes up space, so nothing moves when an error appears. */}
                <div className="min-h-7">
                  <FieldError
                    id="email-error"
                    errors={[fieldState.error]}
                  />
                </div>
              </Field>
            )}
          />

          <Controller
            name="password"
            control={control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Password</FieldLabel>
                <div className="relative">
                  <Input
                    {...field}
                    onChange={(event) => {
                      field.onChange(event);
                      nudgeWaves();
                    }}
                    id={field.name}
                    type={isPasswordVisible ? "text" : "password"}
                    autoComplete="current-password"
                    autoCapitalize="none"
                    spellCheck={false}
                    required
                    aria-invalid={fieldState.invalid}
                    aria-describedby={
                      fieldState.invalid || errors.root ?
                        "password-error"
                      : undefined
                    }
                    className={cn(inputClass, "pr-12")}
                  />
                  <Button
                    variant="ghost"
                    aria-label="Show password"
                    aria-pressed={isPasswordVisible}
                    onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                    className="absolute inset-y-0 right-0 h-full w-12 text-muted-foreground hover:bg-transparent dark:hover:bg-transparent">
                    {isPasswordVisible ?
                      <EyeOffIcon />
                    : <EyeIcon />}
                  </Button>
                </div>
                <div className="min-h-7">
                  <FieldError
                    id="password-error"
                    errors={[fieldState.error ?? errors.root]}
                  />
                </div>
              </Field>
            )}
          />

          <Button
            type="submit"
            size="xl"
            disabled={isSubmitting}
            focusableWhenDisabled
            className="mt-1 w-full">
            <LogInIcon data-icon="inline-start" />
            {getButtonText()}
          </Button>
        </form>
      </div>
    </>
  );
};

export default LoginForm;
