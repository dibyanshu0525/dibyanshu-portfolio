"use client";

import { useState } from "react";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import { submitContactForm } from "@/lib/api-client";
import { ContactFormData } from "@/types";

export function ContactForm() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMessage(null);
    setSuccessMessage(null);

    try {
      const response = await submitContactForm(formData);
      if (response.success) {
        setSuccessMessage(response.message);
        setFormData({ name: "", email: "", subject: "", message: "" });
      } else {
        setErrorMessage("Something went wrong. Please try again or email directly.");
      }
    } catch {
      setErrorMessage("Could not send message. Please reach out via email directly.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-[0_2px_12px_rgba(25,35,70,0.02)] sm:p-8 dark:border-slate-800 dark:bg-[#111827]"
    >
      <h3 className="text-lg font-bold tracking-tight text-slate-900 dark:text-white">
        Send a Message
      </h3>
      <p className="mt-1 text-[13px] text-slate-500 dark:text-slate-400">
        Interested in consulting, analytics architecture, or collaboration? Reach out below.
      </p>

      {successMessage && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-[13px] text-emerald-800 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-300">
          <CheckCircle2 size={18} className="shrink-0 text-emerald-600 mt-0.5" />
          <span>{successMessage}</span>
        </div>
      )}

      {errorMessage && (
        <div className="mt-5 flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-[13px] text-red-800 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300">
          <AlertCircle size={18} className="shrink-0 text-red-600 mt-0.5" />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="mt-6 space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-slate-700 dark:text-slate-300">
              Your Name *
            </label>
            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              placeholder="e.g. Sarah Jenkins"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] text-slate-900 outline-none transition focus:border-violet-600 focus:ring-1 focus:ring-violet-600 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-violet-500"
            />
          </div>

          <div>
            <label className="mb-1.5 block text-[12px] font-semibold text-slate-700 dark:text-slate-300">
              Your Email *
            </label>
            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              placeholder="sarah@company.com"
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] text-slate-900 outline-none transition focus:border-violet-600 focus:ring-1 focus:ring-violet-600 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-violet-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-semibold text-slate-700 dark:text-slate-300">
            Subject *
          </label>
          <input
            type="text"
            required
            value={formData.subject}
            onChange={(e) =>
              setFormData({ ...formData, subject: e.target.value })
            }
            placeholder="e.g. Lead BI Engineer Opportunity / Project Inquiry"
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] text-slate-900 outline-none transition focus:border-violet-600 focus:ring-1 focus:ring-violet-600 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-violet-500"
          />
        </div>

        <div>
          <label className="mb-1.5 block text-[12px] font-semibold text-slate-700 dark:text-slate-300">
            Message *
          </label>
          <textarea
            required
            rows={4}
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
            placeholder="Tell me about your initiative, challenges, or goals..."
            className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-[13px] text-slate-900 outline-none transition focus:border-violet-600 focus:ring-1 focus:ring-violet-600 dark:border-slate-800 dark:bg-slate-900 dark:text-white dark:focus:border-violet-500"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-[13px] font-semibold text-white shadow-md shadow-indigo-950/20 transition hover:from-violet-500 hover:to-indigo-500 disabled:opacity-50"
        >
          {loading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Sending Message...</span>
            </>
          ) : (
            <>
              <Send size={15} />
              <span>Send Direct Message</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
}
