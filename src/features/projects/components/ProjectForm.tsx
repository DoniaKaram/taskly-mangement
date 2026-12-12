
"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { BadgeCheck, Lightbulb } from "lucide-react";
import { useRouter } from "next/navigation";

import {
  createSchema,
  type CreateProjectFormValues,
} from "../schemas/CreateProjectSchema";
import { createProjectAction } from "../actions/project.action";

export default function CreateProjectForm() {
  const router = useRouter();

  const [toast, setToast] = useState<{
    type: "success" | "error";
    message: string;
  } | null>(null);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CreateProjectFormValues>({
    resolver: zodResolver(createSchema),
    defaultValues: {
      title: "",
      description: "",
    },
  });

  const description = watch("description") ?? "";

  async function onSubmit(values: CreateProjectFormValues) {
    setToast(null);

    try {
      const result = await createProjectAction(values);

      if (!result.success) {
        setToast({
          type: "error",
          message: result.message,
        });
        return;
      }

      reset();

      setToast({
        type: "success",
        message: "Project created successfully",
      });
    } catch {
      setToast({
        type: "error",
        message: "Failed To Add New Project, Try Again Later.",
      });
    }
  }

  return (
    <div className="min-h-full bg-[#FAFAFA] px-4 py-6 sm:px-6 lg:px-8">
     
      <div className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide">
        <span className="text-[#43465499]">Projects</span>
        <span className="text-[#aeb4c2]">&gt;</span>
        <span className="text-[#001848]">Add New Project</span>
      </div>

     
      <h1 className="mb-7 text-2xl font-semibold text-[#001848] sm:text-[28px]">
        Add New Project
      </h1>

    
      {toast && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          className={`mx-auto mb-4 max-w-[486px] rounded-lg px-4 py-3 text-sm ${
            toast.type === "success"
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700"
          }`}
        >
          {toast.message}
        </div>
      )}

      <div className="mx-auto w-full max-w-[672px] overflow-hidden rounded-md border border-[#C3C6D633] bg-[#FAFAFA] shadow-sm">
       
        <div className="flex items-center gap-3 border-b border-[#0052CC1A] px-5 py-6 sm:px-6">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#e8eef9] text-[#102f63]">
            <BadgeCheck size={19} />
          </div>

          <div>
            <h2 className="text-base font-semibold text-[#041B3C]">
              Initialize New Project
            </h2>
            <p className="text-[14px] text-[#4F5F7B] sm:text-xs">
              Define the scope and foundational details of your project.
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="space-y-6 px-5 py-6 sm:px-6">
          
            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-[11px] font-semibold uppercase tracking-wide text-[#4F5F7B]"
              >
                Project Title <span className="text-red-500">*</span>
              </label>

              <input
                id="title"
                type="text"
                placeholder="Enter project title"
                maxLength={100}
                {...register("title")}
                className="h-[38px] w-full rounded-md border border-[#e0e5f0] bg-[#e3eaff] px-3 text-xs text-[#10254d] outline-none transition placeholder:text-[#8d9bb7] focus:border-[#1456bd] focus:ring-2 focus:ring-[#1456bd]/10"
              />

              {errors.title && (
                <p className="mt-2 text-[10px] text-red-600">
                  {errors.title.message}
                </p>
              )}
            </div>
                <div>
              <div className="mb-2 flex items-center justify-between">
                <label
                  htmlFor="description"
                  className="text-[11px] font-semibold text-[#4F5F7B]"
                >
                  Description
                </label>

                <span className="text-[11px] text-[#4F5F7B99]">
                  Optional
                </span>
              </div>

              <textarea
                id="description"
                rows={5}
                maxLength={500}
                placeholder="Provide a high-level overview of the project's architectural objectives and key milestones..."
                {...register("description")}
                className="w-full resize-none rounded-md border border-[#e0e5f0] bg-[#e3eaff] px-3 py-3 text-xs leading-5 text-[#10254d] outline-none transition placeholder:text-[#8d9bb7] focus:border-[#1456bd] focus:ring-2 focus:ring-[#1456bd]/10"
              />

              <div className="mt-2 flex justify-between">
                {errors.description ? (
                  <p className="text-[10px] text-red-600">
                    {errors.description.message}
                  </p>
                ) : (
                  <span />
                )}

                <span className="text-[9px] font-medium text-[#526482]">
                  {description.length} / 500 characters
                </span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between gap-4 pt-1">
              <button
                type="button"
                onClick={() => router.back()}
                disabled={isSubmitting}
                className="text-xs font-medium text-[#4F5F7B] transition hover:text-[#10254d] disabled:opacity-50"
              >
                Back
              </button>

              <button
                type="submit"
                disabled={isSubmitting}
                className="rounded-md bg-[#003D9B33] px-6 py-3 text-[14px] font-semibold text-white shadow-md transition hover:bg-[#0643a0] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isSubmitting ? "Creating..." : "Create Project"}
              </button>
            </div>
          </div>

          
          <div className="flex items-start gap-2 border-t border-[#e9edf6] bg-[#F1F3FF] px-5 py-4 text-[9px] leading-5 text-[#647493] sm:px-6">
            <Lightbulb size={14} className="mt-0.5 shrink-0" />
            <p>
              <strong>Pro Tip:</strong> You can invite project members and
              assign epics immediately after the initial creation process.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
