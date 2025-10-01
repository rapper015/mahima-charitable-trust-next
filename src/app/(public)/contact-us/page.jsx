'use client'

import H1 from '@/components/Typo/H1'
import { motion } from 'framer-motion'
import { Mail, MapPin, Phone, User, MessageSquareText } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import toast from 'react-hot-toast'
import FormInput from '@/components/Form/FormInput'
import FormButton from '@/components/Button/FormButton'
import { contactSchema } from '@/lib/validation'
import { useState } from 'react'

export default function ContactPage() {

  const [loading,setLoading] = useState(false);
  
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      phone: '',
      message: '',
    },
  })

  const onSubmit = async (data) => {
    try {
      setLoading(true)
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      const result = await res.json();

      if (!res.ok) {
        toast.error(result.message || 'Something went wrong');
        return;
      }

      toast.success('Message sent successfully!');
      setLoading(false);
      reset();
    } catch (error) {
      console.error("Contact form error:", error);
      toast.error('Failed to send message');
      setLoading(false);
    }
  }

  return (
    <div className="py-14 px-4 text-gray-800 bg-white">
      <div className="max-w-5xl mx-auto space-y-16">
        <H1 title="Contact Us" />

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="flex items-center justify-evenly md:flex-row flex-col gap-5 text-center"
        >
          <div className="md:w-1/2 w-full">
            <Mail className="mx-auto text-primary mb-2" size={28} />
            <p className="font-semibold text-lg">info@mahimacharitabletrust.org</p>
          </div>
          <div className="md:w-1/2 w-full">
            <MapPin className="mx-auto text-primary mb-2" size={28} />
            <p className="font-semibold text-lg">
              Mahima Charitable Trust, Belur, Howrah 711202
            </p>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 bg-gradient-to-b from-gray-100 to-white rounded-2xl p-8 max-w-2xl mx-auto"
        >
          <FormInput
            control={control}
            name="name"
            placeholder="Enter your full name"
            isRequired
            leftIcon={<User className="w-5 h-5 text-gray-500" />}
          />

          <FormInput
            control={control}
            name="email"
            placeholder="Enter your email"
            type="email"
            isRequired
            leftIcon={<Mail className="w-5 h-5 text-gray-500" />}
          />

          <FormInput
            control={control}
            name="phone"
            placeholder="Enter your phone number"
            type="tel"
            isRequired
            leftIcon={<Phone className="w-5 h-5 text-gray-500" />}
          />

          <FormInput
            control={control}
            name="message"
            placeholder="Your message..."
            type="textarea"
            rows={6}
            isRequired
            leftIcon={<MessageSquareText className="w-5 h-5 text-gray-500" />}
          />

          <FormButton title="Send Message" type="submit" loading={loading}/>
        </motion.form>
      </div>
    </div>
  )
}
