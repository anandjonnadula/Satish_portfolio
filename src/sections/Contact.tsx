import { useState, type FormEvent } from 'react'
import { ArrowUpRight, Check, Copy, Download, Mail, Phone, Send } from 'lucide-react'
import { profile } from '../data/content'
import Reveal from '../components/ui/Reveal'
import SceneFrame from '../components/three/SceneFrame'

type Fields = { name: string; email: string; subject: string; message: string }
const empty: Fields = { name: '', email: '', subject: '', message: '' }

function validate(f: Fields) {
  const e: Partial<Fields> = {}
  if (f.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.'
  if (f.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (f.message.trim().length < 10) e.message = 'Please write at least 10 characters.'
  return e
}

function LinkedInGlyph() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden>
      <path d="M4.98 3.5a2.5 2.5 0 11-.02 5 2.5 2.5 0 01.02-5zM3 9.75h4V21H3zM9.5 9.75h3.8v1.6h.06c.53-1 1.83-1.9 3.76-1.9 4.02 0 4.88 2.5 4.88 5.9V21h-4v-5c0-1.3-.03-2.9-1.8-2.9s-2.1 1.4-2.1 2.8V21h-4z" />
    </svg>
  )
}

export default function Contact() {
  const [fields, setFields] = useState<Fields>(empty)
  const [errors, setErrors] = useState<Partial<Fields>>({})
  const [touched, setTouched] = useState(false)
  const [sent, setSent] = useState(false)
  const [copied, setCopied] = useState<'ok' | 'fail' | null>(null)

  const set = (k: keyof Fields) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const next = { ...fields, [k]: e.target.value }
    setFields(next)
    setSent(false)
    if (touched) setErrors(validate(next))
  }

  // No server is involved: a valid form opens the visitor's own email app with the message filled in.
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setTouched(true)
    const errs = validate(fields)
    setErrors(errs)
    const first = (Object.keys(errs) as (keyof Fields)[])[0]
    if (first) {
      document.getElementById(`cf-${first}`)?.focus()
      return
    }
    const body = `${fields.message.trim()}\n\nFrom: ${fields.name.trim()}\nReply to: ${fields.email.trim()}`
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(fields.subject.trim())}&body=${encodeURIComponent(body)}`
    setSent(true)
  }

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied('ok')
    } catch {
      setCopied('fail')
    }
    window.setTimeout(() => setCopied(null), 2200)
  }

  const field = (k: keyof Fields, label: string, type = 'text', auto?: string) => (
    <div>
      <label htmlFor={`cf-${k}`} className="label mb-2 block">
        {label}
      </label>
      {k === 'message' ? (
        <textarea
          id={`cf-${k}`}
          rows={5}
          value={fields[k]}
          onChange={set(k)}
          aria-invalid={!!errors[k]}
          aria-describedby={errors[k] ? `cf-${k}-err` : undefined}
          className={`w-full resize-y border bg-bg px-3.5 py-3 text-base text-ink outline-none transition-colors placeholder:text-mute/60 focus:border-accent ${errors[k] ? 'border-red-500' : 'border-line'}`}
          placeholder="Tell me about the part, product or problem."
        />
      ) : (
        <input
          id={`cf-${k}`}
          type={type}
          autoComplete={auto}
          value={fields[k]}
          onChange={set(k)}
          aria-invalid={!!errors[k]}
          aria-describedby={errors[k] ? `cf-${k}-err` : undefined}
          className={`h-12 w-full border bg-bg px-3.5 text-base text-ink outline-none transition-colors focus:border-accent ${errors[k] ? 'border-red-500' : 'border-line'}`}
        />
      )}
      {errors[k] && (
        <p id={`cf-${k}-err`} className="mt-1.5 text-sm text-red-500 dark:text-red-400">
          {errors[k]}
        </p>
      )}
    </div>
  )

  return (
    <section id="contact" className="section relative overflow-hidden" aria-labelledby="contact-title">
      {/* Backdrop: slow wireframe gear pair */}
      <div className="pointer-events-none absolute inset-0 opacity-80" aria-hidden>
        <SceneFrame scene="wire" label="" interactive={false} className="absolute -right-[20%] top-0 h-full w-[90%] lg:-right-[10%] lg:w-[70%]" fallback={null} />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-r from-bg via-bg/70 to-transparent" aria-hidden />

      <div className="shell relative">
        <Reveal>
          <div className="mb-5 flex items-center gap-4">
            <span className="label text-accent!">09</span>
            <span className="h-px w-10 bg-accent/60" aria-hidden />
            <span className="label">Contact</span>
          </div>
          <h2 id="contact-title" className="max-w-4xl text-5xl font-bold uppercase leading-[0.95] tracking-tight sm:text-6xl lg:text-[5.25rem]">
            Have an engineering idea? <span className="text-accent">Let&rsquo;s build it.</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
          <Reveal>
            <p className="max-w-md text-lg text-mute">
              Open to mechanical design and product development conversations, collaborations, and graduate study opportunities.
            </p>

            <ul className="mt-9 border-t border-line">
              <li className="flex flex-wrap items-center justify-between gap-3 border-b border-line py-4">
                <div className="min-w-0">
                  <p className="label mb-1">Email</p>
                  <a href={`mailto:${profile.email}`} className="break-all font-display text-xl font-medium text-ink transition-colors hover:text-accent sm:text-2xl">
                    {profile.email}
                  </a>
                </div>
                <button type="button" onClick={copy} className="btn min-h-10! px-3! py-2!" aria-live="polite">
                  {copied === 'ok' ? <Check size={14} aria-hidden /> : <Copy size={14} aria-hidden />}
                  {copied === 'ok' ? 'Copied' : copied === 'fail' ? 'Copy failed' : 'Copy email'}
                </button>
              </li>
              <li className="border-b border-line py-4">
                <p className="label mb-1">Phone</p>
                <a href={profile.phoneHref} className="font-display text-xl font-medium text-ink transition-colors hover:text-accent sm:text-2xl">
                  {profile.phone}
                </a>
              </li>
              <li className="border-b border-line py-4">
                <p className="label mb-1">LinkedIn</p>
                <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="break-all font-display text-xl font-medium text-ink transition-colors hover:text-accent sm:text-2xl">
                  {profile.linkedinLabel}
                </a>
              </li>
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="btn">
                <LinkedInGlyph /> LinkedIn <ArrowUpRight size={14} aria-hidden />
              </a>
              <a href={`mailto:${profile.email}`} className="btn">
                <Mail size={15} aria-hidden /> Email
              </a>
              <a href={profile.phoneHref} className="btn">
                <Phone size={15} aria-hidden /> Call
              </a>
              <a href={profile.cvFile} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <Download size={15} aria-hidden /> Download CV
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={submit} noValidate className="panel ticks glass space-y-5 p-5 sm:p-8" aria-label="Contact form">
              <div className="flex items-center justify-between">
                <span className="label text-ink!">Message form</span>
                <span className="label">Opens your email app</span>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                {field('name', 'Name', 'text', 'name')}
                {field('email', 'Email', 'email', 'email')}
              </div>
              {field('subject', 'Subject')}
              {field('message', 'Message')}
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-primary">
                  <Send size={14} aria-hidden /> Compose email
                </button>
                <p className="text-sm text-mute" role="status">
                  {sent
                    ? 'Your email app should now be open with the message ready to send.'
                    : 'Nothing is stored on this site.'}
                </p>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
