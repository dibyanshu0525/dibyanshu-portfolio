import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";
import { Button } from "@/components/ui/Button";

export const dynamic = "force-static";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <div className="rounded-2xl border border-slate-200 bg-white p-8 shadow-sm max-w-md dark:border-slate-800 dark:bg-[#111827]">
        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700 dark:bg-violet-950 dark:text-violet-300">
          404 Not Found
        </span>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
          Page Does Not Exist
        </h1>
        <p className="mt-2 text-[13px] text-slate-500 dark:text-slate-400">
          The requested page could not be located. It might have been relocated or renamed.
        </p>
        <div className="mt-6 flex justify-center gap-2">
          <Button href="/" variant="primary" size="md" className="gap-2">
            <Home size={15} />
            <span>Return Home</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
