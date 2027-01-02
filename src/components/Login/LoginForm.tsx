"use client";

import HummingLogo from "@/components/Login/HummingLogo";
import { Button } from "@/components/shadcnui/button";
import { Field, FieldError, FieldLabel } from "@/components/shadcnui/field";
import { Input } from "@/components/shadcnui/input";
import { authClient } from "@/lib/authClient";
import { loginSchema, type LoginValues } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CircleAlertIcon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

const getErrorMessage = (status: number) => {
  if (status === 401) return "The email or password is wrong.";
  if (status === 429) return "Too many tries. Wait a few seconds.";

  return "Could not log in. Try again.";
};

const LoginForm = () => {
  const router = useRouter();
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const {
    handleSubmit,
    control,
    setError,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "all",
  });

  // This calls the API route instead of a Server Action, because Better Auth
  // limits repeated tries only for requests that come from the browser.
  const onSubmit = async (values: LoginValues) => {
    try {
      const { error } = await authClient.signIn.email(values);

      if (error) {
        setError("root", { message: getErrorMessage(error.status) });
        return;
      }
    } catch {
      setError("root", {
        message: "Could not reach Humspace. Check your connection.",
      });
      return;
    }

    router.replace("/");
    router.refresh();
  };

  return (
    <>
      <HummingLogo isHumming={isSubmitting} />

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mx-auto mt-9 flex w-full max-w-92 flex-col gap-4.5 px-6">
        <h1 className="mb-1.5 font-heading text-[1.375rem] leading-tight font-semibold tracking-tight md:text-2xl">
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
                id={field.name}
                type="email"
                autoComplete="username"
                spellCheck={false}
                required
                aria-invalid={fieldState.invalid}
                className="h-11.5 px-3 md:h-10"
              />
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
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
                  id={field.name}
                  type={isPasswordVisible ? "text" : "password"}
                  autoComplete="current-password"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                  aria-invalid={fieldState.invalid}
                  className="h-11.5 pr-12 pl-3 md:h-10"
                />
                <Button
                  variant="ghost"
                  aria-label="Show password"
                  aria-pressed={isPasswordVisible}
                  onClick={() => setIsPasswordVisible(!isPasswordVisible)}
                  className="absolute inset-y-0 right-0 h-full w-11 text-muted-foreground hover:bg-transparent dark:hover:bg-transparent">
                  {isPasswordVisible ?
                    <EyeOffIcon />
                  : <EyeIcon />}
                </Button>
              </div>
              {fieldState.invalid && <FieldError errors={[fieldState.error]} />}
            </Field>
          )}
        />

        {errors.root && (
          <FieldError className="flex items-start gap-2">
            <CircleAlertIcon className="mt-0.5 size-4 shrink-0" />
            {errors.root.message}
          </FieldError>
        )}

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-1 h-11.5 bg-foreground text-base font-semibold text-background hover:bg-foreground/85 md:h-10 md:text-sm">
          {isSubmitting && <Loader2Icon className="animate-spin" />}
          {isSubmitting ? "Logging in…" : "Log in"}
        </Button>
      </form>
    </>
  );
};

export default LoginForm;
