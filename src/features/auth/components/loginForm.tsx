
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";

import {
  loginSchema,
  type loginFormValues,
} from "../schemas/loginSchema";

import { login} from "../services/auth.service";

export default function LoginForm() {
  const router = useRouter();
  const [apiError, setApiError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<loginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });


  const onSubmit = async (values: loginFormValues) => {
    setApiError("");

    try {
      await login(values);
      router.replace("/project");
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
          <label htmlFor="password" className={labelClass}>
            Password
          </label>

          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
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
        <div className="flex items-center justify-between gap-3">
      <label className="flex cursor-pointer items-center gap-2 text-xs text-[#35496C]">
        <input
          type="checkbox"
          {...register("rememberMe")}
          className="h-4 w-4 text-[#434654] font-bold"
        />
        Remember Me
      </label>

      <button
        type="button"
        className="text-xs font-bold text-[#001848] hover:underline"
      >
        Forgot Password?
      </button>
    </div>

      {apiError && (
        <p role="alert" className="text-sm text-red-500">
          {apiError}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="w-full rounded-md bg-[#003D9B] py-3 text-sm font-bold text-[#FAFAFA] transition hover:bg-[#0052CC] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isSubmitting ? "Signing In..." : "Log In"}
      </button>
    </form>
  );
}
