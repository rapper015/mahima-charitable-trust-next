import FloatingButtons from '@/components/FloatingButtons'
import Footer from '@/components/Footer'
import Header from '@/components/Header'
import React from 'react'

export default function Layout({ children }) {
    return (
        <>
            <Header />
            {children}
            <Footer />
            <FloatingButtons />
        </>
    )
}
