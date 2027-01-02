"use client";

import { Button } from "@/components/shadcnui/button";
import { Field, FieldError, FieldLabel } from "@/components/shadcnui/field";
import { Input } from "@/components/shadcnui/input";
import { cn } from "@/lib/utils";
import { loginSchema, type LoginValues } from "@/lib/zodSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { useState } from "react";
import { Controller, useForm } from "react-hook-form";

type PreviewFormProps = {
  onType: () => void;
  onLoggingInChange: (isLoggingIn: boolean) => void;
  className?: string;
};

const PreviewForm = ({
  onType,
  onLoggingInChange,
  className,
}: PreviewFormProps) => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const {
    handleSubmit,
    control,
    setError,
    formState: { isSubmitting, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
    mode: "onTouched",
  });

  // Pretends to log in. Nothing is sent anywhere.
  const onSubmit = async ({ password }: LoginValues) => {
    onLoggingInChange(true);
    await new Promise((resolve) => setTimeout(resolve, 2600));
    onLoggingInChange(false);

    if (password === "wrong") {
      setError(
        "password",
        { message: "Email or password is wrong" },
        { shouldFocus: true },
      );
    }
  };

  const getButtonText = () => {
    if (isSubmitting) return "Logging in…";
    return isSubmitSuccessful ? "Logged in" : "Log in";
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className={cn("mx-auto w-full max-w-92 px-6", className)}>
      <h1 className="mb-6 font-heading text-[1.375rem] leading-tight font-semibold tracking-tight md:text-2xl">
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
                onType();
              }}
              id={field.name}
              type="email"
              autoComplete="username"
              spellCheck={false}
              required
              aria-invalid={fieldState.invalid}
              aria-describedby={fieldState.invalid ? "email-error" : undefined}
              className="h-11.5 px-3 md:h-10"
            />
            {/* Always takes up space, so nothing moves when an error appears. */}
            <div className="min-h-8">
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
                  onType();
                }}
                id={field.name}
                type={isPasswordVisible ? "text" : "password"}
                autoComplete="current-password"
                autoCapitalize="none"
                spellCheck={false}
                required
                aria-invalid={fieldState.invalid}
                aria-describedby={
                  fieldState.invalid ? "password-error" : undefined
                }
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
            <div className="min-h-8">
              <FieldError
                id="password-error"
                errors={[fieldState.error]}
              />
            </div>
          </Field>
        )}
      />

      <Button
        type="submit"
        disabled={isSubmitting}
        focusableWhenDisabled
        className="h-11.5 w-full bg-foreground text-base font-semibold text-background hover:bg-foreground/85 md:h-10 md:text-sm">
        {getButtonText()}
      </Button>
    </form>
  );
};

export default PreviewForm;
