import Modal from "@/components/Common/Modal";

const WarehouseItemDetail = ({ isOpen, onClose }) => {
  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="w-full max-w-3xl bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 border border-white/10 rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900/95 backdrop-blur-sm border-b border-white/10 px-6 py-4 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-white flex items-center gap-2">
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
              className="lucide lucide-package w-6 h-6 text-cyan-400"
            >
              <path d="m7.5 4.27 9 5.15" />
              <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
              <path d="m3.3 7 8.7 5 8.7-5" />
              <path d="M12 22V12" />
            </svg>
            Item Details
          </h2>
          <button className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors">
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
              className="lucide lucide-x w-6 h-6"
            >
              <path d="M18 6 6 18" />
              <path d="m6 6 12 12" />
            </svg>
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="flex flex-col md:flex-row gap-6">
            <img
              src="https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=300"
              alt="Panasonic LUMIX DC-FZ85D-K [Black] Digital Camera"
              className="w-full md:w-48 h-48 object-cover rounded-lg border border-white/10"
            />
            <div className="flex-1 space-y-4">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">
                  Panasonic LUMIX DC-FZ85D-K [Black] Digital Camera
                </h3>
                <div className="flex flex-wrap gap-2 mb-3">
                  <span className="px-3 py-1 rounded-lg text-sm font-semibold border text-blue-400 bg-blue-500/20 border-blue-500/30">
                    Awaiting Arrival
                  </span>
                  <span className="px-3 py-1 bg-purple-500/20 text-purple-400 border border-purple-500/30 rounded-lg text-sm font-semibold">
                    Store at Warehouse
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-white/70">
                    <span className="font-semibold text-white/90">SKU:</span>
                    <span className="font-mono text-cyan-400">
                      panasonic-lumix-fz85d-k
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70">
                    <span className="font-semibold text-white/90">
                      Order ID:
                    </span>
                    <span className="font-mono text-cyan-400">ORD-225987</span>
                  </div>
                  <div className="flex items-center gap-2 text-white/70">
                    <span className="font-semibold text-white/90">
                      Quantity:
                    </span>
                    <span>2</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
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
                  className="lucide lucide-weight w-5 h-5 text-cyan-400"
                >
                  <circle cx="12" cy="5" r="3" />
                  <path d="M6.5 8a2 2 0 0 0-1.905 1.46L2.1 18.5A2 2 0 0 0 4 21h16a2 2 0 0 0 1.925-2.54L19.4 9.5A2 2 0 0 0 17.48 8Z" />
                </svg>
                <h4 className="font-semibold text-white">
                  Weight & Dimensions
                </h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Actual Weight:</span>
                  <span className="text-white font-semibold">0.50 kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Chargeable Weight:</span>
                  <span className="text-cyan-400 font-semibold">0.60 kg</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-white/70">Dimensions:</span>
                  <span className="text-white font-semibold">
                    20 × 15 × 10 cm
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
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
                  className="lucide lucide-calendar w-5 h-5 text-cyan-400"
                >
                  <path d="M8 2v4" />
                  <path d="M16 2v4" />
                  <rect width="18" height="18" x="3" y="4" rx="2" />
                  <path d="M3 10h18" />
                </svg>
                <h4 className="font-semibold text-white">Important Dates</h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-white/70">Created:</span>
                  <span className="text-white font-semibold">Oct 21, 2025</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white/5 border border-white/10 rounded-lg p-4">
              <div className="flex items-center gap-2 mb-3">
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
                  className="lucide lucide-dollar-sign w-5 h-5 text-cyan-400"
                >
                  <line x1="12" x2="12" y1="2" y2="22" />
                  <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                </svg>
                <h4 className="font-semibold text-white">
                  Payment Information
                </h4>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between pt-2 border-t border-white/10">
                  <span className="text-white/70">Payment Status:</span>
                  <span className="font-semibold text-white/50">Unpaid</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 bg-gray-900/95 backdrop-blur-sm border-t border-white/10 px-6 py-4">
          <button className="w-full px-4 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold rounded-lg hover:from-cyan-400 hover:to-blue-400 transition-colors">
            Close
          </button>
        </div>
      </div>
    </Modal>
  );
};

export default WarehouseItemDetail;
