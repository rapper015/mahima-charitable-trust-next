'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { weeklyMessageSchema } from '@/lib/validation';
import { z } from 'zod';
import FormInput from '@/components/Form/FormInput';
import FormButton from '@/components/Button/FormButton';
import toast from 'react-hot-toast';
import { BookOpenText, Calendar, Handshake, MessageSquareText, Quote } from 'lucide-react';


export default function WeeklyMessageForm() {
    const {
        control,
        handleSubmit,
        reset,
        formState: { errors },
    } = useForm({
        resolver: zodResolver(weeklyMessageSchema),
    });

    const onSubmit = async (data) => {
        try {
            const res = await fetch('/api/weekly-message', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data),
            });

            if (!res.ok) {
                const { message } = await res.json();
                toast.error(message || 'Submission failed');
                return;
            }

            toast.success('Weekly message posted successfully!');
            reset();
        } catch (err) {
            toast.error('Something went wrong.');
            console.error(err);
        }
    };

    return (
        <div className="bg-white p-6 rounded shadow w-full mx-auto">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Post Weekly Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                <div className='flex items-center justify-between gap-4'>
                    <FormInput
                    control={control}
                    name="scripture"
                    placeholder="Enter verse reference (e.g. Acts 1:2)"
                    isRequired
                    leftIcon={<BookOpenText className="w-5 h-5 text-gray-500" />}
                />
                    <FormInput
                    control={control}
                    name="publishDate"
                    type="date"
                    placeholder="Select publish date"
                    isRequired
                    leftIcon={<Calendar className="w-5 h-5 text-gray-500" />}
                    />
                </div>

                <FormInput
                    control={control}
                    name="passageReference"
                    placeholder="Enter the full verse"
                    isRequired
                    leftIcon={<Quote className="w-5 h-5 text-gray-500" />}
                />

                <FormInput
                    control={control}
                    name="sermonBody"
                    placeholder="Enter the main message"
                    isTextarea
                    rows={18}
                    isRequired
                    leftIcon={<MessageSquareText className="w-5 h-5 text-gray-500" />}
                />

                <FormInput
                    control={control}
                    name="prayerPoint"
                    placeholder="Enter a prayer point"
                    isTextarea
                    rows={10}
                    isRequired
                    leftIcon={<Handshake className="w-5 h-5 text-gray-500" />}
                />

                <FormButton title="Submit Message" type="submit" />
            </form>
        </div>
    );
}
