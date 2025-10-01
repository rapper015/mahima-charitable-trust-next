"use client";

import { useEffect, useState } from "react";
import Table from "@/components/Table/Table";
import Pagination from "@/components/Table/Pagination";
import { ScanEye, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import InputWithIcon from "@/components/Input/InputWithIcon";
import { showModal } from "@/store/Modal";
import { useDispatch } from "react-redux";
import TablePage from "@/components/Admin/TablePage";

export default function ContactPage() {
  const router = useRouter();
  const dispatch = useDispatch();  

  const [contacts, setContacts] = useState([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [searchText, setSearchText] = useState("");
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const fetchContacts = async () => {
      setLoading(true);
      const query = new URLSearchParams({
        page: page.toString(),
        ...(searchText ? { search: searchText } : {}),
      });

      const res = await fetch(`/api/contact?${query.toString()}`);
      const data = await res.json();
      setContacts(data.contacts || []);
      setTotalPages(data.totalPages || 1);
      setLoading(false);
    };

    fetchContacts();
  }, [page, searchText]);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearchText(search.trim());
  };

  return (
    <TablePage columns={[
          { key: "name", label: "Name" },
          { key: "email", label: "Email" },
          { key: "phone", label: "Phone" },
          {
            key: "message",
            label: "Message",
            render: (val) => `${val.slice(0, 20)}...`,
          },
          {
            key: "createdAt",
            label: "Date",
            render: (val) => new Date(val).toLocaleDateString(),
          },
        ]
    }
    api={'/api/contact'}
    singleRoute={'admin/contact'}
    title={'Contact Messages'}
    />
  );
}
