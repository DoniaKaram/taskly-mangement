
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import {
  signUpSchema,
  type SignUpFormValues,
} from "../schemas/signUpSchema";

import { signUp } from "../services/auth.service";

export default function SignUpForm() {
  const router = useRouter();
  const [apiError, setApiError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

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
    setApiError("");

    try {
      await signUp(values);
      router.replace("/login");
    } catch (error) {
      setApiError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    }
  };

  const inputClass =
    "w-full rounded-md bg-[#D7E2FF] px-3 py-3 text-sm text-[#737685] placeholder:text-[#737685]outline-none transition focus:ring-2 focus:ring-blue-400";

  const labelClass =
    "mb-1.5 block text-xs font-bold text-[#4F5F7B]";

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
          <p className="mt-1 text-xs text-red-500">
            {errors.name.message}
          </p>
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
          <p className="mt-1 text-xs text-red-500">
            {errors.email.message}
          </p>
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
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#737685]"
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

     
      <div className="rounded-lg bg-[#E8EDFF] p-3 space-y-2">
        <p className="flex items-center gap-2 text-[10px] text-gray-600">
          <span>{password.length >= 8 ? "✓" : "○"}</span>
          At least 8 characters
        </p>

        <p className="flex items-center gap-2 text-[10px] text-gray-600">
          <span>
            {/[A-Z]/.test(password) &&
            /[a-z]/.test(password) &&
            /[0-9]/.test(password)
              ? "✓"
              : "○"}
          </span>
          One uppercase, lowercase, and digit
        </p>

        <p className="flex items-center gap-2 text-[11px] text-[#434654">
          <span>{/[^A-Za-z0-9\s]/.test(password) ? "✓" : "○"}</span>
          One special character
        </p>
      </div>

    
      {apiError && (
        <p role="alert" className="text-sm text-error-color">
          {apiError}
        </p>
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
