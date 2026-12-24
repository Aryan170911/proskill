import { useState, useEffect, type FormEvent } from 'react'
import { ArrowRight, CheckCircle2, Mail, MessageCircle, RotateCcw } from 'lucide-react'
import { BRAND, COURSES, QUALIFICATION_OPTIONS } from '../data/proskillData'

interface AdmissionFormProps {
  selectedCourse: string
  onCourseChange: (value: string) => void
}

interface FormState {
  fullName: string
  phone: string
  email: string
  course: string
  qualification: string
  mode: 'Offline Lab (Chhapra)' | 'Online Live & Recorded'
}

export function AdmissionForm({ selectedCourse, onCourseChange }: AdmissionFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    course: selectedCourse || COURSES[0].title,
    qualification: QUALIFICATION_OPTIONS[0],
    mode: 'Offline Lab (Chhapra)',
  })
  const [error, setError] = useState<string | null>(null)
  const [submitted, setSubmitted] = useState<FormState | null>(null)

  useEffect(() => {
    if (selectedCourse) {
      setForm((prev) => ({ ...prev, course: selectedCourse }))
      setSubmitted(null)
    }
  }, [selectedCourse])

  const buildSummaryText = (data: FormState) =>
    [
      'Hello Proskill (Skill Pro Engineering Academy),',
      'I would like to apply for the January 15, 2027 batch.',
      '',
      `Name: ${data.fullName}`,
      `Mobile: ${data.phone}`,
      `Email: ${data.email}`,
      `Course: ${data.course}`,
      `Qualification: ${data.qualification}`,
      `Preferred Mode: ${data.mode}`,
    ].join('\n')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const cleanPhone = form.phone.replace(/\D/g, '')
    if (form.fullName.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (cleanPhone.length < 10) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    setError(null)
    setSubmitted({ ...form, fullName: form.fullName.trim(), email: form.email.trim() })
  }

  if (submitted) {
    const message = buildSummaryText(submitted)
    const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`
    const mailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `Admission Inquiry — ${submitted.course} (${submitted.fullName})`
    )}&body=${encodeURIComponent(message)}`

    return (
      <div className="rounded-2xl border border-[#2563EB]/25 bg-white p-6 text-[#0B1020] shadow-xl sm:p-8">
        <div className="flex items-start gap-3.5">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#A2F226]/30 text-[#0E265A]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <h3 className="text-xl font-extrabold text-[#0B1020]">
              Application Ready to Send!
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Thank you, <strong>{submitted.fullName}</strong>. Choose WhatsApp or Email below to send your admission request directly to our counselors.
            </p>
          </div>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-2.5 rounded-xl bg-[#F3F6FC] p-4 text-xs sm:grid-cols-2">
          <div>
            <span className="text-slate-500">Course</span>
            <p className="font-bold text-[#0B1020]">{submitted.course}</p>
          </div>
          <div>
            <span className="text-slate-500">Learning Mode</span>
            <p className="font-bold text-[#0B1020]">{submitted.mode}</p>
          </div>
          <div>
            <span className="text-slate-500">Qualification</span>
            <p className="font-bold text-[#0B1020]">{submitted.qualification}</p>
          </div>
          <div>
            <span className="text-slate-500">Contact</span>
            <p className="font-bold text-[#0B1020]">{submitted.phone}</p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition hover:bg-[#1D4ED8]"
          >
            <MessageCircle className="h-4 w-4" />
            Send on WhatsApp
          </a>
          <a
            href={mailHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-[#0B1020] transition hover:bg-slate-50"
          >
            <Mail className="h-4 w-4" />
            Send via Email
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          Edit details or submit another inquiry
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-slate-200 bg-white p-6 text-[#0B1020] shadow-xl sm:p-8"
      noValidate
    >
      <div className="mb-6">
        <h3 className="text-xl font-extrabold text-[#0B1020]">Admission Form</h3>
        <p className="mt-1 text-sm text-slate-600">
          Fill in the details below to reserve your seat for the{' '}
          <strong className="text-[#0E265A]">January 15, 2027</strong> batch.
        </p>
      </div>

      {/* Mode toggle */}
      <div className="mb-5 grid grid-cols-2 gap-2 rounded-xl bg-[#F3F6FC] p-1">
        {(['Offline Lab (Chhapra)', 'Online Live & Recorded'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, mode: option }))}
            className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
              form.mode === option
                ? 'bg-[#0E265A] text-white shadow-sm'
                : 'text-slate-600 hover:text-[#0B1020]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-xs font-bold text-slate-700">
            Full Name *
          </label>
          <input
            id="fullName"
            type="text"
            required
            placeholder="e.g. Rahul Kumar"
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1020] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-bold text-slate-700">
            Mobile Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1020] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-slate-700">
            Email Address *
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1020] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          />
        </div>

        <div>
          <label htmlFor="course" className="mb-1.5 block text-xs font-bold text-slate-700">
            Course Interested In *
          </label>
          <select
            id="course"
            value={form.course}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, course: e.target.value }))
              onCourseChange(e.target.value)
            }}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1020] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          >
            {COURSES.map((course) => (
              <option key={course.id} value={course.title}>
                {course.title}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="qualification"
            className="mb-1.5 block text-xs font-bold text-slate-700"
          >
            Qualification *
          </label>
          <select
            id="qualification"
            value={form.qualification}
            onChange={(e) => setForm((prev) => ({ ...prev, qualification: e.target.value }))}
            className="w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1020] outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/20"
          >
            {QUALIFICATION_OPTIONS.map((qual) => (
              <option key={qual} value={qual}>
                {qual}
              </option>
            ))}
          </select>
        </div>
      </div>

      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col items-stretch justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-[11px] text-slate-500">
          Direct counseling via {BRAND.phones[0]} or {BRAND.email}
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#2563EB] px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition hover:bg-[#1D4ED8]"
        >
          Submit Application
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}
