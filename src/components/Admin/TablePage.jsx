"use client";

import React, { useEffect, useState } from 'react'
import InputWithIcon from '../Input/InputWithIcon';
import Table from '../Table/Table';
import Activity from './Activity';
import Pagination from '../Table/Pagination';
import { useRouter } from 'next/navigation';

export default function TablePage({ columns, api, singleRoute, title, createNew, createRoute }) {
    const router = useRouter();

    const [data, setData] = useState([]);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [search, setSearch] = useState("");
    const [searchText, setSearchText] = useState("");
    const [loading, setLoading] = useState(false);

    // console.log(api)

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const query = new URLSearchParams({
                page: page.toString(),
                ...(searchText ? { search: searchText } : {}),
            });

            const res = await fetch(`${api}?${query.toString()}`);
            const data = await res.json();
            setData(data.data || []);
            setTotalPages(data.totalPages || 1);
            setLoading(false);
        };

        fetchData();
    }, [page, searchText]);

    const handleSearch = (e) => {
        e.preventDefault();
        setPage(1);
        setSearchText(search.trim());
    };

    return (
        <>
            <div className="flex justify-end items-center mb-4 gap-2">
                <form onSubmit={handleSearch} className="flex gap-2">
                    <InputWithIcon
                        type="text"
                        placeholder="Search..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                    <button
                        type="submit"
                        className="bg-primary text-white px-4 py-2 rounded text-sm cursor-pointer"
                    >
                        Search
                    </button>
                </form>

                {createNew && (
                    <button
                        onClick={() => router.push(createRoute)}
                        className="bg-primary text-white px-4 py-2 rounded text-sm cursor-pointer"
                    >
                        Create
                    </button>
                )}
            </div>

            <Table
                loading={loading}
                data={data}
                columns={[{
                    key: "_id",
                    label: "Sl No.",
                    render: (_val, _row, rowIndex) => (page - 1) * 10 + rowIndex + 1,
                }, ...columns,
                {
                    key: "_id",
                    label: "Action",
                    render: (val) => (
                        <Activity type={'deleteModal'} api={`${api}?id=${val}`} val={val} route={singleRoute} />
                    ),
                },
                ]}
            />

            <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
        </>
    );
}
