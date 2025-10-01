import React from 'react'
import { SyncLoader } from 'react-spinners'

export default function FormButton({ title, loading, type, onClick }) {
    return (
        <button disabled={loading} type={type} onClick={onClick} className={`w-full bg-primary text-white px-8 py-2 text-sm uppercase tracking-wide rounded-md font-semibold transition ${!loading ? 'hover:bg-primary-hover cursor-pointer' : ''}`}>
            {loading ? <SyncLoader color='#fff' size={5} /> : title}
        </button>
    )
}
