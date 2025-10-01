"use client";

import TablePage from '@/components/Admin/TablePage';

export default function Page() {

    return (
        <TablePage columns={[{ key: 'scripture', label: 'Reference' },
        {
            key: 'passageReference', label: 'Verse', render: (val) => (
                <div className="max-w-xs truncate">{val.slice(0, 20)}...</div>
            ),
        },

        {
            key: 'sermonBody',
            label: 'Message',
            render: (val) => (
                <div className="max-w-xs truncate">{val.slice(0, 20)}...</div>
            ),
        },
        {
            key: 'prayerPoint',
            label: 'Prayer',
            render: (val) => (
                <div className="max-w-xs truncate">{val.slice(0, 20)}...</div>
            ),
        },
        {
            key: 'createdAt',
            label: 'Date',
            render: (val) => new Date(val).toLocaleDateString(),
        }]}  api={'/api/weekly-message'} singleRoute={`/admin/message/weekly`} title={'Weekly Message'} createNew={true} createRoute={'/admin/message/weekly/new'}/>
    );
}
