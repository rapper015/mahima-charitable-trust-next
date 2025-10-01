
"use client";
import 'react-responsive-modal/styles.css';
import { useDispatch, useSelector } from 'react-redux';
import { hideModal } from '@/store/Modal';
import Modal from 'react-responsive-modal';
import PaypalModal from './PaypalModal';
import DeleteModal from './DeleteModal';

export default function ModalBase() {
	const dispatch = useDispatch();

	const { content, visible } = useSelector(state => state.modal)

	const onCloseModal = () => {
		dispatch(hideModal())
	}

	const renderModalContent = () => {
		switch (content?.type) {
			case 'deleteModal':
				return <DeleteModal data={content}/>;
			case 'paypalModal':
				return <PaypalModal donationData={content?.data} trxId={content?.transactionId} paypalPlanId={content?.paypal_plan_id}/>;
			default:
				return null;
		}
	};
	return (
		<Modal
			open={visible}
			onClose={onCloseModal}
			center
			showCloseIcon={false}
			classNames={{
				overlay: 'bg-black bg-opacity-50 transition-opacity duration-300', // Custom overlay styles
				modal: 'bg-white dark:bg-boxdark p-8 rounded-lg shadow-lg transition-transform duration-300', // Custom modal styles
				closeButton: 'absolute top-2 right-2 p-2', // Position close button
				closeIcon: 'w-6 h-6 text-white', // Close icon styling
			}}
		>
			{renderModalContent()}
		</Modal>
	)
}