import {
  ChevronFirst,
  ChevronLeft,
  ChevronRight,
  ChevronLast,
} from "lucide-react";

export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange = () => {},
}) {
  const safePage = Number(currentPage) || 1;
  const safeTotal = Number(totalPages) || 1;

  const handleChange = (page) => {
    if (page >= 1 && page <= safeTotal && page !== safePage) {
      onPageChange(page);
    }
  };

  return (
    <div className="flex items-center justify-center gap-2 mt-6">
      {/* First Page */}
      <button
        onClick={() => handleChange(1)}
        disabled={safePage === 1}
        className="p-2 rounded-full hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
        title="First Page"
      >
        <ChevronFirst className="w-5 h-5" />
      </button>

      {/* Previous Page */}
      <button
        onClick={() => handleChange(safePage - 1)}
        disabled={safePage === 1}
        className="p-2 rounded-full hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
        title="Previous Page"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      {/* Page Indicator */}
      <span className="mx-2 font-medium text-sm text-gray-700">
        Page <span className="text-black">{safePage}</span> of{" "}
        <span className="text-black">{safeTotal}</span>
      </span>

      {/* Next Page */}
      <button
        onClick={() => handleChange(safePage + 1)}
        disabled={safePage === safeTotal}
        className="p-2 rounded-full hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
        title="Next Page"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      {/* Last Page */}
      <button
        onClick={() => handleChange(safeTotal)}
        disabled={safePage === safeTotal}
        className="p-2 rounded-full hover:bg-gray-200 disabled:opacity-40 disabled:cursor-not-allowed"
        title="Last Page"
      >
        <ChevronLast className="w-5 h-5" />
      </button>
    </div>
  );
}
