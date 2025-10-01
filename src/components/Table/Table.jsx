'use client';

import React from 'react';

const SkeletonCell = () => (
  <div className="h-4 w-full rounded bg-gray-200 animate-pulse"></div>
);

export default function Table({ columns, data, loading = false, skeletonRows = 5 }) {

  return (
    <div className="w-[87vw] md:w-full overflow-x-auto">
      <table className="min-w-full bg-white shadow rounded-lg border border-gray-200">
        <thead>
          <tr className="bg-fuchsia-100 text-fuchsia-700 text-sm">
            {columns.map((col) => (
              <th
                key={col.key}
                className="p-3 text-center font-semibold whitespace-nowrap"
              >
                {col.label}
              </th>
            ))}
          </tr>
        </thead>

        <tbody>
          {loading ? (
            Array.from({ length: skeletonRows }).map((_, rowIndex) => (
              <tr key={`skeleton-${rowIndex}`} className="border-t even:bg-gray-50">
                {columns.map((_, colIndex) => (
                  <td key={colIndex} className="p-3">
                    <SkeletonCell />
                  </td>
                ))}
              </tr>
            ))
          ) : data.length === 0 ? (
            <tr>
              <td
                colSpan={columns.length}
                className="p-4 text-center text-gray-500 text-sm"
              >
                No data available
              </td>
            </tr>
          ) : (
            data.map((row, rowIndex) => (
              <tr
                key={row._id || rowIndex}
                className="border-t even:bg-gray-50"
              >
                {columns.map((col) => (
                  <td
                    key={col.key}
                    className="p-3 text-sm text-gray-800 text-center whitespace-nowrap"
                  >
                    {col.render ? col.render(row[col.key], row, rowIndex) : row[col.key]}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
