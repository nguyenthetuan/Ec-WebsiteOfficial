export default function NotFoundWarehouse() {
  return (
    <div className="text-center py-16 bg-black/30 border border-white/10 rounded-2xl">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="lucide lucide-package w-24 h-24 text-white/40 mx-auto mb-6"
      >
        <path d="m7.5 4.27 9 5.15" />
        <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
        <path d="m3.3 7 8.7 5 8.7-5" />
        <path d="M12 22V12" />
      </svg>

      <h3 className="text-xl font-semibold text-white mb-2 pixel-font">
        No items found
      </h3>
      <p className="text-white/60 mb-4">
        Try adjusting your filters or search query
      </p>
    </div>
  );
}
