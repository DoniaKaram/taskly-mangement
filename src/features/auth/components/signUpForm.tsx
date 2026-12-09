"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { signUpAction } from "../actions/signUp.action";
import { signUpSchema, type SignUpFormValues } from "../schemas/signUpSchema";

export default function SignUpForm() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [serverError, setServerError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      jobTitle: "",
    },
  });

  const password = watch("password") || "";

  const onSubmit = async (values: SignUpFormValues) => {
    setServerError("");
    setSuccessMessage("");

    const result = await signUpAction(values);

    if (!result.success) {
      setServerError(result.message);
      return;
    }

    setSuccessMessage("Account created successfully. Please check your email.");

    router.push("/login");
  };

  const inputClass =
    "w-full rounded-md bg-[#D7E2FF] px-3 py-3 text-sm text-[#737685] placeholder:text-[#737685]outline-none transition focus:ring-2 focus:ring-blue-400";

  const labelClass = "mb-1.5 block text-xs font-bold text-[#4F5F7B]";

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="w-full space-y-4"
    >
      <div>
        <label htmlFor="name" className={labelClass}>
          Name
        </label>

        <input
          id="name"
          type="text"
          placeholder="Enter your full name"
          {...register("name")}
          className={inputClass}
        />

        <p className="mt-1.5 text-[11px] text-[#C3C6D6]">
          3-50 characters, letters only.
        </p>

        {errors.name && (
          <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="email" className={labelClass}>
          Email
        </label>

        <input
          id="email"
          type="email"
          placeholder="yourname@company.com"
          {...register("email")}
          className={inputClass}
        />

        {errors.email && (
          <p className="mt-1 text-xs text-red-500">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label htmlFor="jobTitle" className={labelClass}>
          JOB TITLE (OPTIONAL)
        </label>

        <input
          id="jobTitle"
          type="text"
          placeholder="e.g. Project Manager"
          {...register("jobTitle")}
          className={inputClass}
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label htmlFor="password" className={labelClass}>
            Password
          </label>

          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              {...register("password")}
              className={`${inputClass} pr-12`}
            />

            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute top-1/2 right-3 -translate-y-1/2 text-xs text-[#737685]"
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          {errors.password && (
            <p className="mt-1 text-xs text-red-500">
              {errors.password.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="confirmPassword" className={labelClass}>
            Confirm Password
          </label>

          <input
            id="confirmPassword"
            type={showPassword ? "text" : "password"}
            placeholder="Repeat your password"
            {...register("confirmPassword")}
            className={inputClass}
          />

          {errors.confirmPassword && (
            <p className="mt-1 text-xs text-red-500">
              {errors.confirmPassword.message}
            </p>
          )}
        </div>
      </div>

      <div className="space-y-2 rounded-lg bg-[#E8EDFF] p-3">
        <p className="flex items-center gap-2 text-[10px] text-gray-600">
          <span>
            {password.length >= 8 && password.length <= 64 ? "✓" : "○"}
          </span>
          At least 8 characters
        </p>

        <p className="flex items-center gap-2 text-[10px] text-gray-600">
          <span>{/[a-z]/.test(password) ? "✓" : "○"}</span>
          One lowercase letter
        </p>

        <p className="flex items-center gap-2 text-[10px] text-gray-600">
          <span>
            {/[A-Z]/.test(password) && /[0-9]/.test(password) ? "✓" : "○"}
          </span>
          One uppercase letter and one digit
        </p>

        <p className="flex items-center gap-2 text-[11px] text-[#434654]">
          <span>{/[^A-Za-z0-9\s]/.test(password) ? "✓" : "○"}</span>
          One special character
        </p>
      </div>

      {serverError && (
        <p role="alert" className="text-sm text-red-500">
          {serverError}
        </p>
      )}
      {successMessage && (
        <p className="text-sm text-green-600">{successMessage}</p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-[#003D9B] py-3 text-sm font-bold text-[#FAFAFA] transition hover:bg-[#0052CC] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Creating Account..." : "Create Account"}
      </button>
    </form>
  );
}
