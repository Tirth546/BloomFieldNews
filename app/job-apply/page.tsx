"use client"

import { useState } from "react"
import { PageHeader } from "@/components/page-header"
import { Send, Upload, CheckCircle } from "lucide-react"

export default function JobApplyPage() {
  const [submitted, setSubmitted] = useState(false)
  const [fileName, setFileName] = useState<string | null>(null)

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    if (e.target.files && e.target.files.length > 0) {
      setFileName(e.target.files[0].name)
    }
  }

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 4000)
    setFileName(null)
  }

  return (
    <>
      <PageHeader
        title="Job Apply"
        description="Interested in joining the Bloomfield News team? We are always looking for friendly, reliable people. Fill out the form below to enquire."
      />

      <section className="bg-background py-16 lg:py-24">
        <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8">
          {submitted ? (
            <div className="rounded-xl border border-primary/30 bg-accent p-10 text-center">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-primary">
                <CheckCircle className="h-8 w-8 text-primary-foreground" />
              </div>
              <h3 className="mt-5 text-xl font-bold text-foreground">
                Application Submitted!
              </h3>
              <p className="mt-2 text-base text-muted-foreground">
                Thank you for your interest in joining Bloomfield News. We will
                review your application and get back to you soon.
              </p>
            </div>
          ) : (
            <div className="rounded-xl border border-border bg-card p-8 shadow-sm sm:p-10">
              <h2 className="font-serif text-2xl font-bold text-card-foreground sm:text-3xl">
                Job Enquiry Form
              </h2>
              <p className="mt-2 text-base text-muted-foreground">
                Please fill out the form below and upload your CV. We will
                contact you if there is a suitable position available.
              </p>

              <form
                onSubmit={handleSubmit}
                className="mt-8 flex flex-col gap-5"
              >
                <div>
                  <label
                    htmlFor="fullName"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Full Name
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Jane Doe"
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="jobEmail"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Email Address
                    </label>
                    <input
                      type="email"
                      id="jobEmail"
                      name="jobEmail"
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="jane@example.com"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-1.5 block text-sm font-medium text-foreground"
                    >
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      className="w-full rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                      placeholder="+44 7700 900000"
                    />
                  </div>
                </div>

                {/* CV Upload */}
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-foreground">
                    Upload CV
                  </label>
                  <label
                    htmlFor="cv"
                    className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-input bg-background px-4 py-6 text-sm text-muted-foreground transition-colors hover:border-primary hover:bg-accent"
                  >
                    <Upload className="h-5 w-5" />
                    <span>
                      {fileName ? fileName : "Click to upload your CV (PDF, DOC)"}
                    </span>
                  </label>
                  <input
                    type="file"
                    id="cv"
                    name="cv"
                    accept=".pdf,.doc,.docx"
                    className="sr-only"
                    onChange={handleFileChange}
                  />
                </div>

                <div>
                  <label
                    htmlFor="jobMessage"
                    className="mb-1.5 block text-sm font-medium text-foreground"
                  >
                    Message
                  </label>
                  <textarea
                    id="jobMessage"
                    name="jobMessage"
                    rows={5}
                    className="w-full resize-none rounded-lg border border-input bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20"
                    placeholder="Tell us about yourself and why you would like to work at Bloomfield News..."
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  <Send className="h-4 w-4" />
                  Submit Application
                </button>
              </form>
            </div>
          )}
        </div>
      </section>
    </>
  )
}
