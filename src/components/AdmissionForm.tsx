import { useState, useEffect, type FormEvent } from 'react'
import { ArrowRight, Mail, MessageCircle } from 'lucide-react'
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
  mode: 'Offline Lab (Chhapra)' | 'Online'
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
      `I would like to apply for the ${BRAND.batchLabel} batch.`,
      '',
      `Name: ${data.fullName}`,
      `Mobile: ${data.phone}`,
      `Email: ${data.email}`,
      `Course: ${data.course}`,
      `Qualification: ${data.qualification}`,
      `Mode: ${data.mode}`,
    ].join('\n')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const cleanPhone = form.phone.replace(/\D/g, '')
    if (form.fullName.trim().length < 2) {
      setError('Enter your full name.')
      return
    }
    if (cleanPhone.length < 10) {
      setError('Enter a valid 10-digit mobile number.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Enter a valid email address.')
      return
    }
    setError(null)
    setSubmitted({ ...form, fullName: form.fullName.trim(), email: form.email.trim() })
  }

  const inputClass =
    'w-full rounded-sm border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#0B1020] outline-none transition-colors focus:border-[#2563EB]'

  if (submitted) {
    const message = buildSummaryText(submitted)
    const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`
    const mailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `Admission Inquiry — ${submitted.course} (${submitted.fullName})`
    )}&body=${encodeURIComponent(message)}`

    return (
      <div className="border border-slate-300 bg-white p-6 text-[#0B1020] sm:p-8">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#2563EB]">
          Inquiry Prepared
        </p>
        <h3 className="mt-2 text-2xl font-extrabold tracking-tight text-[#0B1020]">
          Send your application
        </h3>
        <p className="mt-2 text-sm text-slate-600">
          Your details are ready for <strong>{submitted.fullName}</strong>. Choose WhatsApp or email below to reach our admissions desk directly.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-slate-200 py-5 text-xs sm:grid-cols-2">
          <div>
            <dt className="text-slate-500">Course</dt>
            <dd className="mt-0.5 font-bold text-[#0B1020]">{submitted.course}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Mode</dt>
            <dd className="mt-0.5 font-bold text-[#0B1020]">{submitted.mode}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Qualification</dt>
            <dd className="mt-0.5 font-bold text-[#0B1020]">{submitted.qualification}</dd>
          </div>
          <div>
            <dt className="text-slate-500">Mobile</dt>
            <dd className="mt-0.5 font-bold text-[#0B1020]">{submitted.phone}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
          >
            <MessageCircle className="h-4 w-4" />
            Send on WhatsApp
          </a>
          <a
            href={mailHref}
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm border border-[#0B1020] bg-white px-5 py-3 text-sm font-bold text-[#0B1020] transition-colors hover:bg-slate-50"
          >
            <Mail className="h-4 w-4" />
            Send via Email
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-5 text-xs font-semibold text-slate-600 underline underline-offset-4 hover:text-[#0B1020]"
        >
          Edit application details
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="border border-slate-300 bg-white p-6 text-[#0B1020] sm:p-8"
      noValidate
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-slate-200 pb-4">
        <h3 className="text-xl font-extrabold tracking-tight text-[#0B1020]">
          Admission Inquiry
        </h3>
        <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-slate-500">
          Batch: {BRAND.batchDate}
        </span>
      </div>

      {/* Mode Selector */}
      <div className="mt-5 flex border-b border-slate-200">
        {(['Offline Lab (Chhapra)', 'Online'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, mode: option }))}
            className={`-mb-px border-b-2 px-4 py-2.5 text-xs font-bold transition-colors ${
              form.mode === option
                ? 'border-[#2563EB] text-[#0B1020]'
                : 'border-transparent text-slate-500 hover:text-[#0B1020]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-xs font-bold text-slate-700">
            Full Name
          </label>
          <input
            id="fullName"
            type="text"
            required
            placeholder="Rahul Kumar"
            value={form.fullName}
            onChange={(e) => setForm((prev) => ({ ...prev, fullName: e.target.value }))}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="phone" className="mb-1.5 block text-xs font-bold text-slate-700">
            Mobile Number
          </label>
          <input
            id="phone"
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-bold text-slate-700">
            Email Address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="course" className="mb-1.5 block text-xs font-bold text-slate-700">
            Track Interested In
          </label>
          <select
            id="course"
            value={form.course}
            onChange={(e) => {
              setForm((prev) => ({ ...prev, course: e.target.value }))
              onCourseChange(e.target.value)
            }}
            className={inputClass}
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
            Qualification
          </label>
          <select
            id="qualification"
            value={form.qualification}
            onChange={(e) => setForm((prev) => ({ ...prev, qualification: e.target.value }))}
            className={inputClass}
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
        <p className="mt-4 border-l-2 border-red-600 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[11px] text-slate-500">
          Replies via WhatsApp or {BRAND.email}
        </p>
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#2563EB] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1D4ED8]"
        >
          Continue
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </form>
  )
}
