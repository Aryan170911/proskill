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
  mode: 'Offline lab (Chhapra)' | 'Online'
}

export function AdmissionForm({ selectedCourse, onCourseChange }: AdmissionFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    phone: '',
    email: '',
    course: selectedCourse || COURSES[0].title,
    qualification: QUALIFICATION_OPTIONS[0],
    mode: 'Offline lab (Chhapra)',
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
      setError('Enter your full name')
      return
    }
    if (cleanPhone.length < 10) {
      setError('Enter a valid 10-digit mobile number')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Enter a valid email address')
      return
    }
    setError(null)
    setSubmitted({ ...form, fullName: form.fullName.trim(), email: form.email.trim() })
  }

  const inputClass =
    'w-full h-11 rounded-[8px] border border-[#111827]/12 bg-white px-3 text-[14px] text-[#111827] placeholder:text-[#6B7487] outline-none transition-colors duration-150 focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/15'

  if (submitted) {
    const message = buildSummaryText(submitted)
    const whatsappHref = `https://wa.me/${BRAND.whatsappNumber}?text=${encodeURIComponent(message)}`
    const mailHref = `mailto:${BRAND.email}?subject=${encodeURIComponent(
      `Admission inquiry — ${submitted.course} (${submitted.fullName})`
    )}&body=${encodeURIComponent(message)}`

    return (
      <div className="rounded-[14px] border border-[#111827]/8 bg-white p-6 text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-8">
        <p className="text-[12px] font-medium text-[#1D4ED8]">Inquiry prepared</p>
        <h3 className="mt-1 text-[24px] font-medium tracking-[-0.015em] text-[#111827]">
          Send your application
        </h3>
        <p className="mt-2 text-[14px] leading-relaxed text-[#4B5565]">
          Your details for {submitted.fullName} are ready. Send them straight to our admissions desk on WhatsApp or by email.
        </p>

        <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[#111827]/8 py-5 text-[13px] sm:grid-cols-2">
          <div>
            <dt className="text-[#6B7487]">Course</dt>
            <dd className="mt-1 font-medium text-[#111827]">{submitted.course}</dd>
          </div>
          <div>
            <dt className="text-[#6B7487]">Mode</dt>
            <dd className="mt-1 font-medium text-[#111827]">{submitted.mode}</dd>
          </div>
          <div>
            <dt className="text-[#6B7487]">Qualification</dt>
            <dd className="mt-1 font-medium text-[#111827]">{submitted.qualification}</dd>
          </div>
          <div>
            <dt className="text-[#6B7487]">Mobile</dt>
            <dd className="mt-1 font-medium text-[#111827] tabular-nums">{submitted.phone}</dd>
          </div>
        </dl>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[8px] bg-[#2563EB] px-4 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8]"
          >
            <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
            Send on WhatsApp
          </a>
          <a
            href={mailHref}
            className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-[8px] border border-[#111827]/15 bg-[#F5F7FA] px-4 text-[14px] font-medium text-[#111827] transition-colors duration-150 hover:bg-[#ECEFF4]"
          >
            <Mail className="h-4 w-4" strokeWidth={1.5} />
            Send via email
          </a>
        </div>

        <button
          type="button"
          onClick={() => setSubmitted(null)}
          className="mt-5 text-[13px] text-[#4B5565] underline decoration-[#111827]/20 underline-offset-4 transition-colors duration-150 hover:text-[#111827]"
        >
          Edit application details
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[14px] border border-[#111827]/8 bg-white p-6 text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.05)] sm:p-10"
      noValidate
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#111827]/8 pb-4">
        <h3 className="text-[20px] font-medium tracking-[-0.01em] text-[#111827]">
          Admission inquiry
        </h3>
        <span className="font-mono text-[12px] text-[#6B7487] tabular-nums">
          Batch {BRAND.batchDate}
        </span>
      </div>

      <div className="mt-5 inline-flex w-full rounded-[10px] bg-[#ECEFF4] p-1 sm:w-auto">
        {(['Offline lab (Chhapra)', 'Online'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => setForm((prev) => ({ ...prev, mode: option }))}
            className={`flex-1 rounded-[6px] px-4 py-2 text-[13px] font-medium transition-colors duration-150 sm:flex-none ${
              form.mode === option
                ? 'bg-white text-[#111827] shadow-[0_1px_2px_rgba(0,0,0,0.06)]'
                : 'text-[#4B5565] hover:text-[#111827]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="fullName" className="mb-1.5 block text-[13px] font-medium text-[#4B5565]">
            Full name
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
          <label htmlFor="phone" className="mb-1.5 block text-[13px] font-medium text-[#4B5565]">
            Mobile number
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
          <label htmlFor="email" className="mb-1.5 block text-[13px] font-medium text-[#4B5565]">
            Email address
          </label>
          <input
            id="email"
            type="email"
            required
            placeholder="name@example.com"
            value={form.email}
            onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="course" className="mb-1.5 block text-[13px] font-medium text-[#4B5565]">
            Course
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
            className="mb-1.5 block text-[13px] font-medium text-[#4B5565]"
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
        <p className="mt-4 rounded-[8px] border border-[#dc2626]/20 bg-[#dc2626]/5 px-3 py-2 text-[13px] font-medium text-[#dc2626]">
          {error}
        </p>
      )}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] text-[#6B7487]">
          Replies via WhatsApp or {BRAND.email}
        </p>
        <button
          type="submit"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-[8px] bg-[#2563EB] px-5 text-[14px] font-medium text-white transition-colors duration-150 hover:bg-[#1D4ED8] active:scale-[0.98]"
        >
          Continue
          <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
        </button>
      </div>
    </form>
  )
}
