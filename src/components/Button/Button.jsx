import React from 'react'
import { SyncLoader } from 'react-spinners'

export default function Button({ title, loading, type, onClick,inverse }) {
    return (
        <button disabled={loading} type={type} onClick={onClick} className={`inline-block ${inverse?'bg-white hover:bg-gray-100 text-fuchsia-700':'bg-primary hover:bg-primary-hover text-white'} px-6 py-3 rounded-full font-semibold shadow transition uppercase text-sm tracking-wide cursor-pointer`}>
            {loading ? <SyncLoader color='#fff' size={5} /> : title}
        </button>
    )
}
