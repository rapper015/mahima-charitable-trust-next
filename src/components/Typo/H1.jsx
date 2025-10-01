import React from 'react'
import { motion } from 'framer-motion'

export default function H1({ title,inverted,className }) {
    return (
        <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
            className={`text-5xl md:text-7xl  text-center font-semibold font-heading mb-8 tracking-wide uppercase ${inverted ? 'text-white' : 'text-neutral-900 '} ` + className}
        >
            {title}
        </motion.h2>
    )
}
