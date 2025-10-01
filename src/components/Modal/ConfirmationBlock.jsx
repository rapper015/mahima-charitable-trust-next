import React from 'react'
import { useDispatch } from 'react-redux'
import { hideModal } from '@/store/Modal';

export default function ConfirmationBlock({ onClick }) {
	const dispatch = useDispatch();

	return (
		<div className='w-full flex items-center justify-evenly mt-10'>
			<Button title='Yes' className='bg-green-500' onClick={onClick} />
			<Button title='No' className='bg-red-500' onClick={() => dispatch(hideModal())} />
		</div>
	)
}

const Button = ({ title, className, onClick }) => {
	return (
		<button onClick={onClick} className={`py-1 px-4 w-24 text-white cursor-pointer rounded-sm border outline-0 ${className}`}>
			{title}
		</button>
	)
}