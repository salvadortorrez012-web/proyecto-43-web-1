'use client'

import { useState, useCallback } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { experiences } from '@/lib/experiences'
import { ChevronLeft, Lock, Users, Calendar, Phone, Mail, User, MessageSquare, ShoppingCart, Clock } from 'lucide-react'
import { useI18n } from '@/components/providers/I18nProvider'

const CUTOFF_HOUR = 23
const CUTOFF_MINUTE = 30

function isPastCutoff(): boolean {
  const now = new Date()
  return (
    now.getHours() > CUTOFF_HOUR ||
    (now.getHours() === CUTOFF_HOUR && now.getMinutes() >= CUTOFF_MINUTE)
  )
}

function getMinBookingDate(): string {
  const d = new Date()
  d.setDate(d.getDate() + (isPastCutoff() ? 2 : 1))
  return d.toISOString().split('T')[0]
}

function formatDate(isoDate: string, locale: string): string {
  return new Date(isoDate + 'T00:00:00').toLocaleDateString(
    locale === 'en' ? 'en-GB' : 'es-ES',
    { weekday: 'long', day: 'numeric', month: 'long' }
  )
}

const schema = z.object({
  name: z.string().min(2, 'Name too short').max(80),
  email: z.string().email('Invalid email'),
  phone: z.string()
    .min(1, 'Phone number is required')
    .refine(
      (val) => /^\+\d{1,3}[\s\-]?\d[\d\s\-]{6,14}$/.test(val.trim()),
      'Include your country code (e.g. +34 612 345 678 / +44 7911 123456)'
    ),
  date: z.string()
    .min(1, 'Please select a date')
    .refine(
      (val) => !val || val >= getMinBookingDate(),
      'Reservations for this date are closed. Please select a later date.'
    ),
  time: z.string().min(1, 'Please select a time'),
  people: z.coerce.number().int().min(1, 'Min 1 person').max(20, 'Max 20 people'),
  tierLabel: z.string().min(1, 'Please select an option'),
  tierPrice: z.coerce.number().positive(),
  specialRequests: z.string().max(500).optional(),
})

type FormData = z.infer<typeof schema>

function inputClass(hasError: boolean) {
  return `w-full border ${hasError ? 'border-red-300 bg-red-50' : 'border-gray-200 bg-white'} px-3 py-3 text-sm text-[#333] outline-none focus:border-[#1a3a5c] transition-colors`
}

function Field({ label, icon, error, children }: { label: string; icon: React.ReactNode; error?: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="text-xs font-bold uppercase tracking-wide text-[#555] flex items-center gap-1.5">
        <span className="text-[#1a3a5c]">{icon}</span>{label}
      </label>
      {children}
      {error && <p className="text-red-500 text-xs">{error}</p>}
    </div>
  )
}

export default function CheckoutPage({ params }: { params: { slug: string } }) {
  const experience = experiences.find((e) => e.slug === params.slug)
  if (!experience) notFound()

  const { t, locale } = useI18n()

  const defaultTier = experience.pricingTiers?.[0]
  const { register, handleSubmit, watch, setValue, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      people: 1,
      tierLabel: defaultTier?.label ?? '',
      tierPrice: defaultTier?.price ?? experience.price,
      time: '',
    },
  })

  const [submitting, setSubmitting] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)
  const [dateAvailability, setDateAvailability] = useState<{ checking: boolean; blocked: boolean; reason: string; blockedTimes: string[] }>({ checking: false, blocked: false, reason: '', blockedTimes: [] })

  const checkAvailability = useCallback(async (date: string) => {
    if (!date) return
    setDateAvailability({ checking: true, blocked: false, reason: '', blockedTimes: [] })
    try {
      const res = await fetch(`/api/availability?date=${date}&slug=${params.slug}`)
      const data = await res.json()
      setDateAvailability({ checking: false, blocked: !data.available, reason: data.reason ?? '', blockedTimes: data.blockedTimes ?? [] })
    } catch {
      setDateAvailability({ checking: false, blocked: false, reason: '', blockedTimes: [] })
    }
  }, [params.slug])

  const people = watch('people') || 1
  const tierPrice = watch('tierPrice') || experience.price
  const tierLabel = watch('tierLabel')
  const selectedTime = watch('time')

  const isTimeCurrentlyBlocked = dateAvailability.blockedTimes.includes(selectedTime)

  const selectedTier = experience.pricingTiers?.find((t) => t.label === tierLabel)
  const isFlat = selectedTier?.perPerson === false
  const depositPerUnit = selectedTier?.deposit ?? tierPrice
  const depositTotal = isFlat ? depositPerUnit : depositPerUnit * people
  const fullTotal = isFlat ? tierPrice : tierPrice * people
  const remainingAtVenue = fullTotal - depositTotal
  const hasDeposit = selectedTier?.deposit !== undefined

  const timeOptions = Array.from({ length: 25 }, (_, i) => {
    const h = Math.floor(i / 2) + 8
    const m = i % 2 === 0 ? '00' : '30'
    return `${h.toString().padStart(2, '0')}:${m}`
  })

  async function onSubmit(data: FormData) {
    setSubmitting(true)
    setServerError(null)
    try {
      const res = await fetch('/api/paycomet/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, slug: params.slug }),
      })
      const json = await res.json()
      if (!res.ok) {
        setServerError(json.error || 'Payment could not be initiated. Please try again.')
        setSubmitting(false)
        return
      }
      window.location.href = json.challengeUrl
    } catch {
      setServerError('Network error. Please check your connection and try again.')
      setSubmitting(false)
    }
  }

  return (
    <main className="bg-[#f5f5f5] min-h-screen py-6 sm:py-10">
      <div className="max-w-[960px] mx-auto px-3 sm:px-4">

        <Link href={`/experiencias/${params.slug}`} className="inline-flex items-center gap-1.5 text-[#1a3a5c] hover:text-[#f5920a] text-sm font-semibold mb-5 transition-colors">
          <ChevronLeft className="w-4 h-4" /> {t.checkout_back}
        </Link>

        <div className="grid lg:grid-cols-[1fr_300px] gap-6 items-start">

          {/* ── Mobile-only order summary (shown above form) ── */}
          <div className="lg:hidden bg-white shadow-sm p-4 flex flex-col gap-2">
            <h3 className="font-bold text-[#222] text-sm uppercase tracking-wide border-b border-gray-100 pb-2">{t.checkout_summary}</h3>
            <div className="text-sm font-semibold text-[#333]">{experience.title}</div>
            {tierLabel && <div className="text-xs text-[#888]">{tierLabel}</div>}
            {hasDeposit ? (
              <div className="flex flex-col gap-1 border-t border-gray-100 pt-2 text-sm">
                <div className="flex justify-between text-[#999]">
                  <span>{t.checkout_full_price}</span>
                  <span>€{fullTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-[#999]">
                  <span>{t.checkout_remaining}</span>
                  <span>€{remainingAtVenue.toFixed(2)}</span>
                </div>
                <div className="flex justify-between font-extrabold text-[#f5920a] text-base pt-1 border-t border-gray-100 mt-1">
                  <span>{t.checkout_book_now}</span>
                  <span>€{depositTotal.toFixed(2)}</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between text-sm border-t border-gray-100 pt-2">
                <span className="text-[#666]">{isFlat ? t.checkout_fixed_label : `€${tierPrice} × ${people}`}</span>
                <span className="font-extrabold text-[#f5920a] text-lg">€{fullTotal.toFixed(2)}</span>
              </div>
            )}
          </div>

          {/* ── Left: form ── */}
          <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">

            {/* Tier selector */}
            {experience.pricingTiers && experience.pricingTiers.length > 0 && (
              <div className="bg-white shadow-sm p-5 sm:p-6">
                <h2 className="font-bold text-[#222] text-base mb-4">{t.checkout_select}</h2>
                <div className="flex flex-col gap-2">
                  {experience.pricingTiers.map((tier) => {
                    const isSelected = tierLabel === tier.label
                    const tDeposit = tier.deposit
                    const isPrivate = tier.perPerson === false
                    return (
                      <button key={tier.label} type="button"
                        onClick={() => { setValue('tierLabel', tier.label); setValue('tierPrice', tier.price) }}
                        className={`flex flex-col sm:flex-row sm:justify-between sm:items-center px-4 py-3 border text-sm font-medium transition-colors text-left gap-1 ${
                          isSelected ? 'border-[#f5920a] bg-orange-50 text-[#f5920a]' : 'border-gray-200 hover:border-[#1a3a5c] text-[#333]'
                        }`}
                      >
                        <span className="font-semibold">{tier.label}</span>
                        <span className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
                          <span className={`font-bold ${isSelected ? 'text-[#f5920a]' : 'text-[#333]'}`}>
                            €{tier.price}{!isPrivate && <span className="font-normal text-[#888]">{t.checkout_per_person}</span>}
                          </span>
                          {tDeposit !== undefined && (
                            <span className="bg-[#1a3a5c] text-white text-xs font-bold px-2 py-0.5 rounded-full whitespace-nowrap">
                              {t.checkout_deposit_badge} €{tDeposit}{!isPrivate ? t.checkout_per_person : ''}
                            </span>
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
                <input type="hidden" {...register('tierLabel')} />
                <input type="hidden" {...register('tierPrice')} />
                {errors.tierLabel && <p className="text-red-500 text-xs mt-2">{errors.tierLabel.message}</p>}
              </div>
            )}

            {/* Contact details */}
            <div className="bg-white shadow-sm p-5 sm:p-6">
              <h2 className="font-bold text-[#222] text-base mb-4">{t.checkout_details}</h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label={t.checkout_name} icon={<User className="w-4 h-4" />} error={errors.name?.message}>
                  <input {...register('name')} type="text" placeholder="John Doe" className={inputClass(!!errors.name)} />
                </Field>
                <Field label={t.checkout_email} icon={<Mail className="w-4 h-4" />} error={errors.email?.message}>
                  <input {...register('email')} type="email" placeholder="john@email.com" className={inputClass(!!errors.email)} />
                </Field>
                <Field label={t.checkout_phone} icon={<Phone className="w-4 h-4" />} error={errors.phone?.message}>
                  <input {...register('phone')} type="tel" placeholder="+34 612 345 678" maxLength={16} className={inputClass(!!errors.phone)} />
                </Field>
                <Field label={t.checkout_people} icon={<Users className="w-4 h-4" />} error={errors.people?.message}>
                  <input
                    {...register('people')}
                    type="number" min={1} max={experience.maxGroupSize}
                    disabled={isFlat}
                    className={`${inputClass(!!errors.people)} ${isFlat ? 'opacity-50 cursor-not-allowed' : ''}`}
                  />
                  {isFlat && <p className="text-xs text-[#999] mt-1">{t.checkout_flat_note} (máx. {experience.maxGroupSize} pers.)</p>}
                </Field>
                <div>
                  <Field label={t.checkout_date} icon={<Calendar className="w-4 h-4" />} error={errors.date?.message}>
                    <input
                      {...register('date')}
                      type="date"
                      min={getMinBookingDate()}
                      className={inputClass(!!errors.date || dateAvailability.blocked)}
                      onChange={(e) => {
                        register('date').onChange(e)
                        checkAvailability(e.target.value)
                      }}
                    />
                    {dateAvailability.checking && (
                      <p className="text-xs text-[#888] mt-1 flex items-center gap-1">
                        <span className="w-3 h-3 border-2 border-[#888]/40 border-t-[#888] rounded-full animate-spin inline-block" />
                        Checking availability…
                      </p>
                    )}
                    {dateAvailability.blocked && !dateAvailability.checking && (
                      <p className="text-xs text-red-600 bg-red-50 border border-red-200 px-3 py-2 mt-1 leading-relaxed font-medium">
                        ⛔ {dateAvailability.reason || 'This date is not available. Please choose another date.'}
                      </p>
                    )}
                    {!dateAvailability.blocked && !dateAvailability.checking && isPastCutoff() && (
                      <p className="text-xs text-amber-600 bg-amber-50 border border-amber-200 px-3 py-2 mt-1 leading-relaxed">
                        ⚠️ {t.checkout_closed_prefix} <strong>{formatDate(getMinBookingDate(), locale)}</strong>.
                      </p>
                    )}
                    {!dateAvailability.blocked && !dateAvailability.checking && !isPastCutoff() && (
                      <p className="text-xs text-[#999] mt-1">
                        {t.checkout_closing}
                      </p>
                    )}
                  </Field>
                </div>
                <div>
                  <Field label={(t as any).checkout_time || 'Hora'} icon={<Clock className="w-4 h-4" />} error={errors.time?.message}>
                    <select
                      {...register('time')}
                      className={inputClass(!!errors.time || dateAvailability.blocked || isTimeCurrentlyBlocked)}
                      disabled={dateAvailability.blocked || dateAvailability.checking || !watch('date')}
                    >
                      <option value="">{watch('date') ? '-- Selecciona hora --' : '-- Selecciona fecha primero --'}</option>
                      {timeOptions.map((time) => {
                        const isBlocked = dateAvailability.blockedTimes.includes(time)
                        return (
                          <option key={time} value={time} disabled={isBlocked}>
                            {time} {isBlocked ? '(Completo)' : ''}
                          </option>
                        )
                      })}
                    </select>
                    {isTimeCurrentlyBlocked && (
                      <p className="text-xs text-red-600 mt-1 font-medium">
                        ⛔ Esta hora ya no está disponible.
                      </p>
                    )}
                  </Field>
                </div>
                <div className="sm:col-span-2">
                  <Field label={t.checkout_special} icon={<MessageSquare className="w-4 h-4" />} error={errors.specialRequests?.message}>
                    <textarea {...register('specialRequests')} rows={3} placeholder="Allergies, accessibility needs, special occasions…" className={`${inputClass(!!errors.specialRequests)} resize-none`} />
                  </Field>
                </div>
              </div>
            </div>

            {serverError && (
              <div className="bg-red-50 border border-red-200 text-red-700 text-sm px-4 py-3">{serverError}</div>
            )}

            <button type="submit" disabled={submitting || dateAvailability.blocked || dateAvailability.checking || isTimeCurrentlyBlocked}
              className="w-full bg-[#f5920a] hover:bg-[#e07e08] active:bg-[#c96d07] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-bold text-base py-4 flex items-center justify-center gap-2 transition-colors min-h-[56px]"
            >
              {submitting ? (
                <><span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> {t.checkout_redirecting}</>
              ) : (
                <><ShoppingCart className="w-5 h-5" /> {hasDeposit ? `${t.checkout_pay_deposit} €${depositTotal.toFixed(2)}` : `${t.checkout_pay_full} €${fullTotal.toFixed(2)}`}</>
              )}
            </button>

            <p className="text-center text-xs text-[#aaa] flex items-center justify-center gap-1">
              <Lock className="w-3 h-3" /> {t.checkout_secure}
            </p>
          </form>

          {/* ── Right: order summary (desktop only) ── */}
          <div className="hidden lg:flex bg-white shadow-sm p-5 flex-col gap-4 lg:sticky lg:top-4">
            <h3 className="font-bold text-[#222] text-sm uppercase tracking-wide border-b border-gray-100 pb-3">{t.checkout_summary}</h3>
            <div className="text-sm font-semibold text-[#333] leading-snug">{experience.title}</div>
            {tierLabel && <div className="text-xs text-[#888]">{tierLabel}</div>}
            <div className="flex flex-col gap-2 text-sm border-t border-gray-100 pt-3">
              {hasDeposit ? (
                <>
                  <div className="flex justify-between text-[#999]">
                    <span>{t.checkout_full_price}</span>
                    <span>€{fullTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-[#999]">
                    <span>{t.checkout_remaining}</span>
                    <span>€{remainingAtVenue.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between font-extrabold text-[#f5920a] text-lg border-t border-gray-100 pt-2 mt-1">
                    <span>{t.checkout_book_now}</span><span>€{depositTotal.toFixed(2)}</span>
                  </div>
                </>
              ) : (
                <>
                  {!isFlat && <div className="flex justify-between text-[#666]"><span>{t.checkout_per_person_label}</span><span>€{tierPrice}</span></div>}
                  {!isFlat && <div className="flex justify-between text-[#666]"><span>{t.checkout_people_label}</span><span>× {people}</span></div>}
                  <div className="flex justify-between font-extrabold text-[#f5920a] text-lg border-t border-gray-100 pt-2 mt-1">
                    <span>{t.checkout_total}</span><span>€{fullTotal.toFixed(2)}</span>
                  </div>
                </>
              )}
            </div>
            <div className="bg-[#f5f5f5] px-3 py-2.5 text-xs text-[#666] leading-relaxed">
              {hasDeposit && <><span className="text-[#1a3a5c] font-semibold">✓ {t.checkout_deposit_note}</span><br /></>}
              ✓ {t.checkout_cancellation}<br />
              ✓ {t.checkout_confirmation}<br />
              ✓ {t.checkout_safety}
            </div>
            <div className="flex items-center gap-2 text-xs text-[#888]">
              <Lock className="w-3.5 h-3.5 text-[#1a3a5c] flex-shrink-0" />
              {t.checkout_card_note}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
