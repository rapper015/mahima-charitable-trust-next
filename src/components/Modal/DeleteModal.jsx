import React from 'react'
import ConfirmationBlock from './ConfirmationBlock'
import { useDispatch } from 'react-redux'
import { hideModal } from '@/store/Modal'
import toast from 'react-hot-toast'

export default function DeleteModal({ data }) {
	const dispatch = useDispatch()

	const handleDelete = async () => {
		try {
			const res = await fetch(data?.api, { method: 'DELETE' });
			const result = await res.json();

			if (res.ok && result.success) {
				toast.success(result?.message ?? 'Deleted successfully');
				dispatch(hideModal());
			} else {
				toast.error(result?.message ?? 'Failed to delete');
			}
		} catch (error) {
			toast.error('Server Error');
			console.error(error);
		}
	}

	return (
		<div className='flex items-start flex-col'>
			<h1 className=' font-bold text-lg'>{data?.title}</h1>
			<p className=''>(Not reversible)</p>
			<ConfirmationBlock onClick={handleDelete} />
		</div>
	)
}