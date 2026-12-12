import Link from "next/link";
import { getProjects } from "@/features/projects/services/GetProject.service";
import Pagination from "@/components/ui/Pagination";

export default async function ProjectsPage() {
  let projects;

  try {
    projects = await getProjects();
  } catch (error) {
    console.error("Failed to fetch projects:", error);

    return (
      <main className="min-h-screen bg-[#fcfdff] px-4 py-12 flex items-center justify-center">
        <div className="mx-auto flex max-w-md flex-col items-center text-center">
     
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#fdecec] text-[#e04f4f]">
            <svg
              className="h-6 w-6"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M10.584 5.075c.86-1.497 3.012-1.497 3.872 0l7.04 12.24c.855 1.487-.218 3.335-1.936 3.335H5.48c-1.718 0-2.791-1.848-1.936-3.335l7.04-12.24Z" />
              <line x1="12" y1="9" x2="12" y2="13" />
              <line x1="12" y1="17" x2="12.01" y2="17" />
            </svg>
          </div>

          <h1 className="text-xl font-bold text-[#0b1938]">
            Something went wrong
          </h1>

          <p className="mt-2.5 max-w-xs text-sm leading-relaxed text-[#64748b]">
            We&apos;re having trouble retrieving your projects right now. Please
            try again in a moment.
          </p>

          <Pagination mode="error" />
        </div>
      </main>
    );
  }

  if (projects.length === 0) {
    return (
      <main className="min-h-screen bg-[#fcfdff] px-4 py-12 flex items-center justify-center">
        <div className="mx-auto flex max-w-md flex-col items-center text-center">
       
          <div className="relative mb-7 flex h-36 w-36 items-center justify-center rounded-2xl bg-[#eef3fc]">
         
            <div className=" -top-2 -right-2 absolute flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm border border-[#e2e8f0] text-[#475569]">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z" />
              </svg>
            </div>


            <div className="-bottom-2 -left-2 absolute flex h-9 w-9 items-center justify-center rounded-lg bg-white shadow-sm border border-[#e2e8f0] text-[#475569]">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path d="M3 3l7.07 16.97 2.51-7.39 7.39-2.51L3 3z" />
              </svg>
            </div>

            <div className="flex h-16 w-16 items-center justify-center rounded-xl bg-[#dbe7fc] text-[#1d4ed8]">
              <svg
                className="h-8 w-8"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <circle cx="12" cy="5" r="2" />
                <path d="M12 7v4" />
                <path d="m7 21 5-10 5 10" />
                <path d="M8.5 17h7" />
              </svg>
            </div>
          </div>

          <h1 className="text-2xl font-bold text-[#0b1938]">No Projects</h1>

          <p className="mt-3 max-w-sm text-sm leading-6 text-[#64748b]">
            You don&apos;t have any projects yet. Start by defining your first
            architectural workspace to begin tracking tasks and epics.
          </p>

          <Link
            href="/project/add"
            className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#0553c9] px-6 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0444a6]"
          >
            Create New Project
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#fcfdff] px-4 py-8 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl">
        
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-[28px] font-bold tracking-tight text-[#001848]">
              Projects
            </h1>
            <p className="mt-1 text-sm text-[#64748b]">
              Manage and curate your projects
            </p>
          </div>

          <Link
            href="/project/add"
            className="inline-flex items-center justify-center rounded-lg bg-[#0553c9] px-5 py-3 text-sm font-semibold text-white shadow-xs transition hover:bg-[#0444a6]"
          >
            Create New Project
          </Link>
        </div>

       
        <Pagination mode="list" projects={projects} />
      </div>
    </main>
  );
}