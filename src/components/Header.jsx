'use client'

import Link from 'next/link'
import { useState, useEffect } from 'react'
import { ArrowRight, Menu, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : 'auto'
  }, [isOpen])

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Gallery', href: '/gallery' },
    { name: 'Join Us', href: '/join-us' },
    { name: 'Contact', href: '/contact-us' },
  ]

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-24">
        <Link href="/" className="text-xl font-bold text-primary font-heading">
          Mahima Charitable Trust
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex space-x-6 items-center">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-gray-700 hover:text-primary font-semibold tracking-wider uppercase transition"
            >
              {item.name}
            </Link>
          ))}
          <Link
            href="/give"
            className="bg-primary text-white font-heading px-6 py-1 flex items-center gap-2 font-semibold tracking-wider uppercase rounded-full hover:bg-primary-hover transition"
          >
            Give
            <ArrowRight size={18} />
          </Link>
        </nav>

        {/* Mobile menu button */}
        <button
          onClick={() => setIsOpen(true)}
          className="md:hidden text-primary"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Fullscreen Mobile Sidebar Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 bg-black/30"
            onClick={() => setIsOpen(false)}
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3 }}
              className="absolute right-0 top-0 h-full w-3/4 max-w-sm bg-white shadow-xl p-6 flex flex-col gap-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <span className="text-xl font-bold text-primary font-heading">
                  🤝 Mahima Charitable Trust
                </span>
                <button onClick={() => setIsOpen(false)} className="text-gray-600">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <nav className="flex flex-col gap-4">
                {navigation.map((item, index) => (
                  <motion.div
                    key={item.name}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * index }}
                  >
                    <Link
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="text-gray-800 hover:text-primary font-semibold tracking-wider uppercase transition"
                    >
                      {item.name}
                    </Link>
                  </motion.div>
                ))}
                <Link
                  href="/give"
                  onClick={() => setIsOpen(false)}
                  className="mt-4 flex items-center justify-center bg-primary text-white font-heading px-8 py-1 gap-2 font-semibold tracking-wider uppercase rounded-full transition"
                >
                  Give
                  <ArrowRight size={18} />
                </Link>
              </nav>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
