// components/products/CustomOrderForm.tsx
'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { Drawer } from 'vaul'
import { toast } from 'react-hot-toast'
import ReactConfetti from 'react-confetti'
import { Sparkles, Send, X, ArrowRight, ArrowLeft } from 'lucide-react'

const formSchema = z.object({
  occasion: z.string().min(1, 'Occasion is required'),
  flowerTypes: z.array(z.string()).min(1, 'Select at least one flower preference'),
  colors: z.array(z.string()).min(1, 'Select at least one color preference'),
  budgetRange: z.string().min(1, 'Budget range is required'),
  cardMessage: z.string().max(150, 'Card message must be under 150 characters').optional(),
  recipientName: z.string().min(1, 'Recipient name is required'),
  specialInstruction: z.string().optional(),
  clientName: z.string().min(1, 'Your name is required'),
  clientPhone: z.string().min(10, 'Phone must be at least 10 digits'),
  clientWhatsApp: z.string().min(10, 'WhatsApp number is required'),
  referenceImage: z.string().optional(),
  preferredDelivery: z.string().min(1, 'Preferred delivery date is required')
})

type FormData = z.infer<typeof formSchema>

interface CustomOrderFormProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CustomOrderForm({ open, onOpenChange }: CustomOrderFormProps) {
  const [step, setStep] = useState(1)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    trigger,
    formState: { errors },
    reset
  } = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      occasion: '',
      flowerTypes: [],
      colors: [],
      budgetRange: '₹500 - ₹1000',
      cardMessage: '',
      recipientName: '',
      specialInstruction: '',
      clientName: '',
      clientPhone: '',
      clientWhatsApp: '',
      referenceImage: '',
      preferredDelivery: ''
    }
  })

  const formValues = watch()

  // Stepper helper
  const nextStep = async () => {
    let fieldsToValidate: any[] = []
    if (step === 1) {
      fieldsToValidate = ['occasion', 'flowerTypes', 'colors', 'budgetRange']
    } else if (step === 2) {
      fieldsToValidate = ['recipientName', 'cardMessage']
    }

    const isValid = await trigger(fieldsToValidate)
    if (isValid) {
      setStep(prev => prev + 1)
    } else {
      toast.error('Please resolve validation errors in the current step.')
    }
  }

  const prevStep = () => {
    setStep(prev => prev - 1)
  }

  const onSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      const response = await fetch('/api/custom-orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      })

      if (!response.ok) {
        throw new Error('Failed to save order')
      }

      const responseData = await response.json()
      
      // Build WhatsApp message
      const whatsappNumber = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '+919999999999'
      const message = `Hi Petal & Craft! I just submitted a Custom Order Request (ID: ${responseData.id}):
- Occasion: ${data.occasion}
- Flower Types: ${data.flowerTypes.join(', ')}
- Colors: ${data.colors.join(', ')}
- Budget: ${data.budgetRange}
- Recipient: ${data.recipientName}
- Delivery Date: ${data.preferredDelivery}
- Client Name: ${data.clientName}

Can you please confirm this order?`

      const whatsappUrl = `https://wa.me/${whatsappNumber.replace(/[^\d+]/g, '')}?text=${encodeURIComponent(message)}`
      
      // Success triggers
      setShowConfetti(true)
      toast.success('Custom Order Request submitted successfully!')
      
      setTimeout(() => {
        window.open(whatsappUrl, '_blank')
        setShowConfetti(false)
        onOpenChange(false)
        reset()
        setStep(1)
      }, 3000)

    } catch (err) {
      console.error(err)
      toast.error('An error occurred submitting request.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const toggleArrayValue = (field: 'flowerTypes' | 'colors', value: string) => {
    const current = formValues[field] as string[]
    const updated = current.includes(value)
      ? current.filter(item => item !== value)
      : [...current, value]
    setValue(field, updated, { shouldValidate: true })
  }

  return (
    <>
      {showConfetti && <ReactConfetti numberOfPieces={150} style={{ zIndex: 100 }} />}

      <Drawer.Root open={open} onOpenChange={onOpenChange}>
        <Drawer.Portal>
          <Drawer.Overlay className="fixed inset-0 z-50 bg-black/40 backdrop-blur-xs" />
          <Drawer.Content className="fixed bottom-0 left-0 right-0 z-50 mt-24 flex h-[90vh] flex-col rounded-t-[2.5rem] bg-cream border-t border-rose/30 outline-none">
            <div className="flex-1 rounded-t-[2.5rem] p-6 flex flex-col overflow-y-auto max-w-xl mx-auto w-full">
              {/* Drag indicator handle */}
              <div className="mx-auto mb-4 h-1.5 w-12 rounded-full bg-text-light/50 flex-shrink-0" />
              
              {/* Header */}
              <div className="flex justify-between items-center mb-6 flex-shrink-0">
                <div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-text-dark flex items-center gap-1.5">
                    <Sparkles className="text-dusty-pink fill-dusty-pink animate-pulse" size={20} />
                    Custom Bouquet Maker
                  </h2>
                  <p className="text-xs text-text-muted">Tell us your dream arrangement, and we will weave it</p>
                </div>
                <button
                  onClick={() => onOpenChange(false)}
                  className="p-1 rounded-full hover:bg-blush transition-colors text-text-muted"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Progress Steps Indicator */}
              <div className="flex items-center justify-between mb-8 flex-shrink-0">
                {[1, 2, 3].map((num) => (
                  <div key={num} className="flex items-center flex-1 last:flex-none">
                    <div
                      className={`h-7 w-7 rounded-full flex items-center justify-center text-xs font-bold transition-colors border ${
                        step === num
                          ? 'bg-dusty-pink text-white border-dusty-pink'
                          : step > num
                          ? 'bg-sage text-text-dark border-sage'
                          : 'bg-white text-text-light border-rose/25'
                      }`}
                    >
                      {step > num ? '✓' : num}
                    </div>
                    {num < 3 && (
                      <div
                        className={`h-[2px] flex-grow mx-2 transition-colors ${
                          step > num ? 'bg-sage' : 'bg-rose/20'
                        }`}
                      />
                    )}
                  </div>
                ))}
              </div>

              {/* Form Content steps */}
              <form onSubmit={handleSubmit(onSubmit)} className="flex-grow flex flex-col justify-between">
                <div>
                  {step === 1 && (
                    <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                      {/* Occasion */}
                      <div>
                        <label className="block text-xs font-bold text-text-dark uppercase mb-2">Occasion</label>
                        <select
                          {...register('occasion')}
                          className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink"
                        >
                          <option value="">Select occasion...</option>
                          <option value="Birthday">Birthday</option>
                          <option value="Anniversary">Anniversary</option>
                          <option value="Valentine">Valentine</option>
                          <option value="Mother's Day">Mother's Day</option>
                          <option value="Custom Event">Bespoke Custom Event</option>
                        </select>
                        {errors.occasion && <p className="text-xs text-rose mt-1 font-semibold">{errors.occasion.message}</p>}
                      </div>

                      {/* Flower Types */}
                      <div>
                        <label className="block text-xs font-bold text-text-dark uppercase mb-2">Flower Preference</label>
                        <div className="flex flex-wrap gap-2">
                          {['Crochet Roses', 'Crochet Tulips', 'Crochet Daisies', 'Pipe Cleaner Lavender', 'Pipe Cleaner Sunflowers'].map(type => {
                            const isSelected = formValues.flowerTypes?.includes(type)
                            return (
                              <button
                                type="button"
                                key={type}
                                onClick={() => toggleArrayValue('flowerTypes', type)}
                                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                                  isSelected
                                    ? 'bg-dusty-pink text-white border-dusty-pink'
                                    : 'bg-white text-text-muted border-rose/20 hover:border-dusty-pink'
                                }`}
                              >
                                {type}
                              </button>
                            )
                          })}
                        </div>
                        {errors.flowerTypes && <p className="text-xs text-rose mt-1 font-semibold">{errors.flowerTypes.message}</p>}
                      </div>

                      {/* Colors */}
                      <div>
                        <label className="block text-xs font-bold text-text-dark uppercase mb-2">Color Palettes</label>
                        <div className="flex flex-wrap gap-2">
                          {['Classic Red', 'Blush Pink', 'Lilac Lavender', 'Sunshine Yellow', 'Cream White', 'Mixed Pastel'].map(color => {
                            const isSelected = formValues.colors?.includes(color)
                            return (
                              <button
                                type="button"
                                key={color}
                                onClick={() => toggleArrayValue('colors', color)}
                                className={`px-3 py-2 rounded-xl text-xs font-medium border transition-colors ${
                                  isSelected
                                    ? 'bg-dusty-pink text-white border-dusty-pink'
                                    : 'bg-white text-text-muted border-rose/20 hover:border-dusty-pink'
                                }`}
                              >
                                {color}
                              </button>
                            )
                          })}
                        </div>
                        {errors.colors && <p className="text-xs text-rose mt-1 font-semibold">{errors.colors.message}</p>}
                      </div>

                      {/* Budget */}
                      <div>
                        <label className="block text-xs font-bold text-text-dark uppercase mb-2">Budget Range</label>
                        <div className="grid grid-cols-3 gap-2">
                          {['₹300 - ₹500', '₹500 - ₹1000', '₹1000 - ₹2500', '₹2500 - ₹5000', '₹5000+'].map(budget => {
                            const isSelected = formValues.budgetRange === budget
                            return (
                              <button
                                type="button"
                                key={budget}
                                onClick={() => setValue('budgetRange', budget, { shouldValidate: true })}
                                className={`px-2 py-2 rounded-xl text-xs font-medium border transition-colors ${
                                  isSelected
                                    ? 'bg-dusty-pink text-white border-dusty-pink'
                                    : 'bg-white text-text-muted border-rose/20'
                                }`}
                              >
                                {budget}
                              </button>
                            )
                          })}
                        </div>
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                      {/* Recipient Name */}
                      <div>
                        <label className="block text-xs font-bold text-text-dark uppercase mb-2">Recipient Name</label>
                        <input
                          type="text"
                          {...register('recipientName')}
                          placeholder="Who is this beautiful gift for?"
                          className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink"
                        />
                        {errors.recipientName && <p className="text-xs text-rose mt-1 font-semibold">{errors.recipientName.message}</p>}
                      </div>

                      {/* Card Message */}
                      <div>
                        <div className="flex justify-between items-center mb-2">
                          <label className="block text-xs font-bold text-text-dark uppercase">Message Card (Optional)</label>
                          <span className="text-[10px] text-text-light">{formValues.cardMessage?.length || 0}/150 chars</span>
                        </div>
                        <textarea
                          {...register('cardMessage')}
                          rows={3}
                          placeholder="Write a message to be handwritten on our wax-sealed premium gift card..."
                          className="w-full px-4 py-3 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink resize-none"
                        />
                        {errors.cardMessage && <p className="text-xs text-rose mt-1 font-semibold">{errors.cardMessage.message}</p>}
                      </div>

                      {/* Special Instructions */}
                      <div>
                        <label className="block text-xs font-bold text-text-dark uppercase mb-2">Special Requests / Instructions</label>
                        <textarea
                          {...register('specialInstruction')}
                          rows={2}
                          placeholder="E.g. Extra ribbons, specific leaf wrapping, etc."
                          className="w-full px-4 py-3 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink resize-none"
                        />
                      </div>
                    </div>
                  )}

                  {step === 3 && (
                    <div className="space-y-5 animate-in fade-in slide-in-from-right-4 duration-300">
                      <div className="grid grid-cols-2 gap-4">
                        {/* Name */}
                        <div>
                          <label className="block text-xs font-bold text-text-dark uppercase mb-2">Your Name</label>
                          <input
                            type="text"
                            {...register('clientName')}
                            placeholder="Daisy"
                            className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink"
                          />
                          {errors.clientName && <p className="text-xs text-rose mt-1 font-semibold">{errors.clientName.message}</p>}
                        </div>

                        {/* Preferred Delivery Date */}
                        <div>
                          <label className="block text-xs font-bold text-text-dark uppercase mb-2">Delivery Date</label>
                          <input
                            type="date"
                            {...register('preferredDelivery')}
                            className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink"
                          />
                          {errors.preferredDelivery && <p className="text-xs text-rose mt-1 font-semibold">{errors.preferredDelivery.message}</p>}
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        {/* Phone */}
                        <div>
                          <label className="block text-xs font-bold text-text-dark uppercase mb-2">Phone</label>
                          <input
                            type="tel"
                            {...register('clientPhone')}
                            placeholder="9999999999"
                            className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink"
                          />
                          {errors.clientPhone && <p className="text-xs text-rose mt-1 font-semibold">{errors.clientPhone.message}</p>}
                        </div>

                        {/* WhatsApp */}
                        <div>
                          <label className="block text-xs font-bold text-text-dark uppercase mb-2">WhatsApp Number</label>
                          <input
                            type="tel"
                            {...register('clientWhatsApp')}
                            placeholder="9999999999"
                            className="w-full h-11 px-4 rounded-xl border border-rose/30 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-dusty-pink"
                          />
                          {errors.clientWhatsApp && <p className="text-xs text-rose mt-1 font-semibold">{errors.clientWhatsApp.message}</p>}
                        </div>
                      </div>

                      {/* Reference Image */}
                      <div>
                        <label className="block text-xs font-bold text-text-dark uppercase mb-2">Reference Photo (Optional)</label>
                        <div className="border-2 border-dashed border-rose/30 rounded-xl p-4 text-center bg-white">
                          <p className="text-xs text-text-light mb-1">Drag and drop or select reference image</p>
                          <p className="text-[10px] text-text-light/70">Support WebP, PNG, JPG (Max 5MB)</p>
                          <input
                            type="text"
                            placeholder="Paste image URL..."
                            {...register('referenceImage')}
                            className="mt-2 w-full h-8 px-2 rounded border border-rose/25 bg-cream text-[10px] focus:outline-none focus:ring-1 focus:ring-dusty-pink"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Footer Buttons */}
                <div className="mt-8 flex gap-3 border-t border-rose/10 pt-4 flex-shrink-0">
                  {step > 1 && (
                    <button
                      type="button"
                      onClick={prevStep}
                      className="px-6 h-12 rounded-full border border-rose/30 text-text-dark font-semibold text-sm flex items-center justify-center gap-1.5 hover:bg-blush transition-colors"
                    >
                      <ArrowLeft size={16} /> Back
                    </button>
                  )}

                  {step < 3 ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="flex-grow h-12 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-text-dark transition-colors font-semibold text-sm flex items-center justify-center gap-1.5 shadow-sm"
                    >
                      Continue <ArrowRight size={16} />
                    </button>
                  ) : (
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-grow h-12 rounded-full bg-dusty-pink text-white hover:bg-rose hover:text-text-dark transition-colors font-semibold text-sm flex items-center justify-center gap-1.5 shadow-sm disabled:opacity-50"
                    >
                      {isSubmitting ? 'Submitting...' : 'Submit Request'} <Send size={16} />
                    </button>
                  )}
                </div>
              </form>
            </div>
          </Drawer.Content>
        </Drawer.Portal>
      </Drawer.Root>
    </>
  )
}
