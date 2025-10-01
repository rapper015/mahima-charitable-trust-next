'use client'

import H1 from '@/components/Typo/H1'
import { motion } from 'framer-motion'

export default function SchedulePage() {
    return (
        <div className="pt-24 pb-32 px-4 text-gray-800 bg-white">
            <div className="max-w-5xl mx-auto space-y-16">

                <H1 title={'Our Activities'}/>

                {/* Schedule Items */}
                <div className="space-y-10">
                    {[
                        {
                            title: 'Community Service Programs',
                            time: 'Every Sunday 09:30 AM – 12:00 PM',
                        },
                        {
                            title: 'Education Support Sessions',
                            time: 'Every Sunday 05:00 PM – 07:00 PM',
                        },
                        {
                            title: 'Youth Development Programs',
                            time: 'Every Wednesday 05:00 PM – 06:30 PM',
                        },
                        {
                            title: 'Healthcare Assistance',
                            time: 'Every Friday 12:00 PM – 02:00 PM',
                        },
                    ].map((item, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.4, delay: idx * 0.1 }}
                            viewport={{ once: true }}
                            className="border-l-4 border-fuchsia-600 pl-6 py-4 bg-fuchsia-50 rounded-md"
                        >
                            <h3 className="text-xl md:text-2xl font-semibold text-fuchsia-700">{item.title}</h3>
                            <p className="text-gray-700 mt-1 text-base md:text-lg">{item.time}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
                <div className="w-full border-t flex flex-col md:flex-row gap-10 mt-20">

                    {/* Address Block 1 */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="flex-1 pt-10 text-center md:text-left"
                    >
                        <h3 className="text-xl md:text-2xl font-semibold text-fuchsia-700 mb-2 text-center">Office Address</h3>
                        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4 text-center">
                            "Mahima Charitable Trust" <br />
                            240, Belur Bazar, GT Road, Belur, Howrah – 711202
                        </p>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3682.7304253130933!2d88.34695617606016!3d22.626539679453384!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89d7810a2cc79%3A0xc8fc7d0e77067454!2sKing&#39;s%20Glory%20Church!5e0!3m2!1sen!2sin!4v1752180401514!5m2!1sen!2sin"
                            width="100%"
                            height="400"
                            allowFullScreen
                            loading="lazy"
                            style={{ border: 0 }}
                            referrerPolicy="no-referrer-when-downgrade"
                            className="rounded-md"
                        ></iframe>
                    </motion.div>

                    {/* Address Block 2 */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        viewport={{ once: true }}
                        className="flex-1 pt-10 text-center md:text-left"
                    >
                        <h3 className="text-xl md:text-2xl font-semibold text-fuchsia-700 mb-2 text-center">Activity Center</h3>
                        <p className="text-gray-700 text-base md:text-lg leading-relaxed mb-4 text-center">
                            "Sharmik Mongol Kendra" <br />
                            GT Road, Belur, Howrah – 711202
                        </p>
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d460.3408593852578!2d88.35041261152719!3d22.62667219806165!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f89d6efea35ad1%3A0x521739e7cc1a829!2sShramik%20Mangal%20Kendra%20(Labour%20Welfare%20Centre)!5e0!3m2!1sen!2sin!4v1751924263920!5m2!1sen!2sin"
                            width="100%"
                            height="400"
                            allowFullScreen
                            loading="lazy"
                            style={{ border: 0 }}
                            referrerPolicy="no-referrer-when-downgrade"
                            className="rounded-md"
                        ></iframe>
                    </motion.div>

                </div>
            </div>
    )
}
