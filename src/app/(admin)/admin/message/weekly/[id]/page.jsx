'use client';

import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';

export default function WeeklyMessageDetailPage() {
  const { id } = useParams();
  const [message, setMessage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!id) return;

    const fetchMessage = async () => {
      try {
        const res = await fetch(`/api/weekly-message?id=${id}`);
        const data = await res.json();

        if (!res.ok) throw new Error(data.message || 'Failed to fetch message');

        setMessage(data.data); // access message from `data`
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchMessage();
  }, [id]);

  if (loading) return <div className="p-4">Loading...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;
  if (!message) return <div className="p-4">Message not found.</div>;

  return (
    <div className="w-full mx-auto mt-6 p-6 bg-white shadow-md rounded-lg">
      <h1 className="text-3xl font-bold mb-4">Weekly Message</h1>

      <div className="space-y-3">
        <p>
          <strong>Scripture:</strong> {message.scripture}
        </p>
        <p>
          <strong>Passage Reference:</strong> {message.passageReference}
        </p>

        <div>
          <strong>Sermon:</strong>
          <div className="bg-gray-100 mt-1 p-3 rounded-md whitespace-pre-line">
            {message.sermonBody}
          </div>
        </div>

        <div>
          <strong>Prayer Point:</strong>
          <div className="bg-gray-50 mt-1 p-3 rounded-md whitespace-pre-line">
            {message.prayerPoint}
          </div>
        </div>

        <p className="text-sm text-gray-500">
          Publish Date: {new Date(message.publishDate).toLocaleDateString()}
        </p>
        <p className="text-sm text-gray-500">
          Created on: {new Date(message.createdAt).toLocaleDateString()}
        </p>
      </div>
    </div>
  );
}
