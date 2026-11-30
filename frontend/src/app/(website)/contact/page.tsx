import { Metadata } from "next";
import {
  Mail,
  MapPin,
  Phone,
  Linkedin,
  BookOpen,
  Github,
  FileDown,
  Sparkles,
} from "lucide-react";
import { ContactForm } from "@/features/contact/ContactForm";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Card } from "@/components/ui/Card";
import { siteConfig } from "@/config/site";
import { constructMetadata } from "@/lib/metadata";

export const metadata: Metadata = constructMetadata({
  title: "Contact | Dibyanshu Sharma - BI Engineer",
  description:
    "Get in touch with Dibyanshu Sharma for BI consulting, DAX optimization, Unity Catalog migrations, or enterprise analytics leadership.",
});

export default function ContactPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Initiate Conversation"
          title="Get in"
          highlight="Touch"
          description="Whether discussing enterprise BI architecture, consulting engagements, or full-time leadership opportunities, feel free to drop a message."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Contact Details & Channels */}
          <div className="space-y-6">
            <Card className="space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Contact Information
              </h3>

              <div className="space-y-4 text-[13px]">
                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                    <Mail size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">Direct Email</p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="font-semibold text-slate-800 hover:text-coffee-bean-600 transition dark:text-slate-200 dark:hover:text-coffee-bean-400"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                    <Phone size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">Phone</p>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      {siteConfig.phone}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-coffee-bean-50 text-coffee-bean-700 dark:bg-coffee-bean-950/60 dark:text-coffee-bean-300">
                    <MapPin size={16} />
                  </div>
                  <div>
                    <p className="text-[11px] font-semibold text-slate-400">Location</p>
                    <p className="font-semibold text-slate-800 dark:text-slate-200">
                      {siteConfig.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <a
                  href={siteConfig.resumePath}
                  download="Dibyanshu_Sharma_Resume.pdf"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-coffee-bean-600 py-2.5 text-[12px] font-semibold text-white shadow-sm hover:bg-coffee-bean-700 dark:bg-coffee-bean-400 dark:text-coffee-bean-950 dark:hover:bg-coffee-bean-300"
                >
                  <FileDown size={15} /> Download Resume PDF
                </a>
              </div>
            </Card>

            <Card>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3">
                Online Profiles
              </h3>
              <div className="space-y-2.5 text-[13px]">
                <a
                  href={siteConfig.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-2.5 text-slate-700 hover:border-coffee-bean-300 hover:bg-coffee-bean-50/40 transition dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <span className="flex items-center gap-2">
                    <Linkedin size={16} className="text-blue-600" />
                    <span>LinkedIn</span>
                  </span>
                  <span className="text-[11px] text-slate-400">in/dibyanshu</span>
                </a>

                <a
                  href={siteConfig.links.medium}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-2.5 text-slate-700 hover:border-coffee-bean-300 hover:bg-coffee-bean-50/40 transition dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <span className="flex items-center gap-2">
                    <BookOpen size={16} className="text-muted-teal-600" />
                    <span>Medium Stories</span>
                  </span>
                  <span className="text-[11px] text-slate-400">@dibyanshusharma16</span>
                </a>

                <a
                  href={siteConfig.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-slate-100 p-2.5 text-slate-700 hover:border-coffee-bean-300 hover:bg-coffee-bean-50/40 transition dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-800"
                >
                  <span className="flex items-center gap-2">
                    <Github size={16} className="text-slate-800 dark:text-slate-200" />
                    <span>GitHub</span>
                  </span>
                  <span className="text-[11px] text-slate-400">github.com/dibyanshu</span>
                </a>
              </div>
            </Card>
          </div>

          {/* Interactive Form */}
          <div className="lg:col-span-2">
            <ContactForm />
          </div>
        </div>
      </div>
    </div>
  );
}
