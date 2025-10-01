import { showModal } from '@/store/Modal';
import { ScanEye, Trash2 } from 'lucide-react'
import { useRouter } from 'next/navigation';
import React from 'react'
import { useDispatch } from 'react-redux';


export default function Activity({ type, api, route, val }) {
    const router = useRouter();
    const dispatch = useDispatch();

    return (
        <div className="w-full flex items-center justify-center gap-4">
            <ScanEye
                className="text-primary w-4 h-4 cursor-pointer"
                onClick={() => router.push(`${route}/${val}`)}
            />
            <Trash2 className="text-primary w-4 h-4 cursor-pointer" onClick={() => dispatch(showModal({ type, api, title: `Are you sure you want to delete?` }))} />
        </div>
    )
}
