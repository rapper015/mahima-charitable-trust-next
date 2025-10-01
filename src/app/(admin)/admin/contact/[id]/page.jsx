'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function ContactDetailPage() {
  const { id } = useParams();
  const [contact, setContact] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchContact = async () => {
      try {
        const res = await fetch(`/api/contact?id=${id}`);
        const data = await res.json();

        if (!res.ok) throw new Error(data.message || 'Failed to fetch');

        setContact(data.contact);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchContact();
  }, [id]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;
  if (!contact) return <div className="p-4">No contact found.</div>;

  return (
    <div className="w-full mx-auto mt-6 p-4 bg-white shadow rounded-lg">
      <h1 className="text-2xl font-bold mb-4">Message</h1>
      <div className="space-y-2">
        <p><strong>Name:</strong> {contact.name}</p>
        <p><strong>Email:</strong> {contact.email}</p>
        <p><strong>Phone:</strong> {contact.phone}</p>
        <p><strong>Message:</strong></p>
        <div className="bg-gray-50 p-3 rounded-md whitespace-pre-line">{contact.message}</div>
        <p className="text-sm text-gray-500 mt-4">
          Submitted on: {new Date(contact.createdAt).toLocaleString()}
        </p>
      </div>
    </div>
  );
}
