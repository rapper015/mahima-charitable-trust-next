'use client'

import { motion } from 'framer-motion'
import { Instagram, Youtube, Facebook } from "lucide-react"
import Link from 'next/link'

export default function Footer() {
  return (
    <footer className="bg-white border-gray-300 border-t text-gray-700">
      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 sm:grid-cols-3 md:grid-cols-5 gap-8 text-center md:text-left">
        {/* Logo/Name */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          viewport={{ once: true }}
        >
          <h3 className="text-2xl font-bold text-primary font-heading">Mahima Charitable Trust</h3>
          <p className="mt-2 text-sm text-gray-500">
            Serving Community. Spreading Hope. Making a Difference.
          </p>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h4 className="text-lg font-semibold mb-3 text-primary font-heading">Quick Links</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/" className="hover:text-primary transition">Home</Link></li>
            <li><Link href="https://www.youtube.com/@kingsgloryministry" target='_blank' className="hover:text-primary transition">Videos</Link></li>
            <li><Link href="/gallery" className="hover:text-primary transition">Gallery</Link></li>
            <li><Link href="/todays-message" className="hover:text-primary transition">Today’s Message</Link></li>
          </ul>
        </motion.div>

        {/* Policies & Support Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          viewport={{ once: true }}
        >
          <h4 className="text-lg font-semibold mb-3 text-primary font-heading">Policies & Support</h4>
          <ul className="space-y-2 text-sm">
            <li><Link href="/terms" className="hover:text-primary transition">Terms & Conditions</Link></li>
            <li><Link href="/refund" className="hover:text-primary transition">Refund Policy</Link></li>
            <li><Link href="/policy" className="hover:text-primary transition">Privacy Policy</Link></li>
            <li><Link href="/contact-us" className="hover:text-primary transition">Contact Us</Link></li>
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h4 className="text-lg font-semibold mb-3 text-primary font-heading">Contact</h4>
          <ul className="space-y-2 text-sm">
            <li><a href="mailto:info@mahimacharitabletrust.org">info@mahimacharitabletrust.org</a></li>
            {/* <li>Phone: <a href="tel:+91-98765-43210">+91-98765-43210</a></li> */}
            <li><a href="https://maps.app.goo.gl/vH21boZNHvzN6mzY9" target='_blank'>Mahima Charitable Trust Belur, Howrah 711202</a></li>
          </ul>
        </motion.div>

        {/* Social Links */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          viewport={{ once: true }}
        >
          <h4 className="text-lg font-semibold mb-3 text-primary font-heading">Follow Us</h4>
          <div className="flex justify-center md:justify-start items-center gap-4 text-primary text-xl">
            <a href="https://www.youtube.com/@kingsgloryministry" target="_blank" aria-label="YouTube">
              <Youtube className="w-6 h-6 hover:scale-110 transition" />
            </a>
            <a href="https://www.facebook.com/profile.php?id=100088986139284" target="_blank" aria-label="Facebook">
              <Facebook className="w-5 h-5 hover:scale-110 transition" />
            </a>
             <a href="https://www.instagram.com/kingsglory_church?igsh=dDFheHVlNWY5cnli" target="_blank" aria-label="Facebook">
              <Instagram className="w-5 h-5 hover:scale-110 transition" />
            </a>

          </div>
        </motion.div> */}
      </div>

      <div className="border-t border-gray-200 text-center text-sm text-gray-500 py-4 px-4">
        © {new Date().getFullYear()} Mahima Charitable Trust. All rights reserved.
      </div>
    </footer>
  )
}
