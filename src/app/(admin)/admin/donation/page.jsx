"use client";
import TablePage from "@/components/Admin/TablePage";

export default function DonationPage() {

    return (
        <TablePage api={'/api/donation'} singleRoute={'/admin/donation'} columns={[{ key: "name", label: "Name" },
        {
            key: "amount",
            label: "Amount",
            render: (value, row) => {
                const formatter = new Intl.NumberFormat(row.currency === 'INR' ? 'en-IN' : 'en-US', {
                    style: 'currency',
                    currency: row.currency,
                    minimumFractionDigits: 2,
                    maximumFractionDigits: 2,
                });
                return formatter.format(value);
            },
        },
        { key: "phoneNumber", label: "Phone" },
        {
            key: "paymentType",
            label: "Donation/Partner",
            render: (value) => (value === "one-time" ? "Donation" : "Partner"),
        },
        { key: "gateway", label: "Gateway" },
        {
            key: "createdAt",
            label: "Date",
            render: (val) => new Date(val).toLocaleDateString(),
        }]} />
    );
}
