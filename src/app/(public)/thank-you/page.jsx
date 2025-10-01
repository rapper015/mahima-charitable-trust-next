"use client";
import Button from "@/components/Button/Button";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const ThankYouPage = ({ searchParams }) => {
    const router = useRouter();
    const transactionId = searchParams?.tid

    if (!transactionId) {
        router.replace('/give');
    }

    return (
        <div className="min-h-[70vh] flex items-center justify-center px-4 flex-col gap-6">
            <div className="mb-6 text-center">
                <h2 className="text-xl md:text-2xl font-semibold uppercase text-primary">
                    May God richly bless you for your generous heart.
                </h2>
                <p className="text-gray-600 mt-1">Thank you for your payment!</p>
            </div>

            <div className="bg-gradient-to-b from-gray-100 to-white rounded-2xl p-8 max-w-md w-full text-center">
                <CheckCircle className="text-green-500 mx-auto mb-4" size={48} />
                <h1 className="text-2xl font-bold mb-2">Payment Successful!</h1>
                <p className="text-gray-600 mb-4">
                    Thank you for your payment. Contact us if you have any questions.
                </p>

                <div className="text-left text-sm p-4 bg-white rounded-lg">
                    <p><span className="font-semibold">Transaction ID:</span> {transactionId}</p>
                    <p><span className="font-semibold">Status:</span> Completed</p>
                </div>

                <div className="mt-6 flex items-center justify-center gap-4 flex-col">
                    <Link href={'/'} replace><Button title="Go to Home" /></Link>
                    {/* <Button title={'Download Recipt'} /> */}
                </div>
            </div>
        </div>
    );
};

export default ThankYouPage;
