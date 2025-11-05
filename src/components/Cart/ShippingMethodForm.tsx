import Modal from "../Common/Modal";

interface ShippingMethodFormProps {
  isOpen: boolean;
  onClose: () => void;
}

const ShippingMethodForm = ({ isOpen, onClose }: ShippingMethodFormProps) => {
  <Modal isOpen={isOpen}>
    <div className="w-full max-w-3xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl">
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex space-x-4">
          <button className="px-4 py-2 rounded-lg font-medium transition-all bg-cyan-500 text-black">
            Shipping Cost Estimator
          </button>
          <button className="px-4 py-2 rounded-lg font-medium transition-all text-white/70 hover:text-white hover:bg-white/10">
            Rate Table
          </button>
        </div>
        <button onClick={onClose} className="text-white/60 hover:text-white">
          ✕
        </button>
      </div>

      <div className="p-6">
        <div className="space-y-4">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-3">
            <select className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white col-span-2">
              <option>United States</option>
              <option>Japan</option>
              <option>Australia</option>
            </select>
            <input
              className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
              placeholder="ZIP"
            />
            <input
              className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
              placeholder="Weight (kg)"
            />
            <input
              className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
              placeholder="L (cm)"
            />
            <input
              className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
              placeholder="W (cm)"
            />
            <input
              className="bg-white/10 border border-white/20 rounded px-3 py-2 text-white"
              placeholder="H (cm)"
            />
          </div>

          <div className="grid md:grid-cols-4 gap-3">
            <button className="text-left p-4 rounded-lg border border-cyan-400 bg-cyan-500/10">
              <div className="text-white font-bold">EMS</div>
              <div className="text-cyan-400 text-xl font-extrabold mt-1">
                $28.00
              </div>
              <div className="text-2xl font-bold text-cyan-400 pixel-font">
                $28.00
              </div>
              <div className="text-white/60 text-sm">3–7 days • Tracking ✓</div>
            </button>

            <button className="text-left p-4 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10">
              <div className="text-white font-bold">Air Parcel</div>
              <div className="text-cyan-400 text-xl font-extrabold mt-1">
                $24.00
              </div>
              <div className="text-2xl font-bold text-cyan-400 pixel-font">
                $24.00
              </div>
              <div className="text-white/60 text-sm">
                6–10 days • Tracking ✓
              </div>
            </button>

            <button className="text-left p-4 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10">
              <div className="text-white font-bold">Surface Mail</div>
              <div className="text-cyan-400 text-xl font-extrabold mt-1">
                $17.00
              </div>
              <div className="text-2xl font-bold text-cyan-400 pixel-font">
                $17.00
              </div>
              <div className="text-white/60 text-sm">
                1–3 months • Tracking ✓
              </div>
            </button>

            <button className="text-left p-4 rounded-lg border border-white/20 bg-white/5 hover:bg-white/10">
              <div className="text-white font-bold">DHL</div>
              <div className="text-cyan-400 text-xl font-extrabold mt-1">
                $57.00
              </div>
              <div className="text-2xl font-bold text-cyan-400 pixel-font">
                $57.00
              </div>
              <div className="text-white/60 text-sm">2–5 days • Tracking ✓</div>
            </button>
          </div>

          <div className="border-t border-white/10 pt-4 flex items-center justify-between">
            <div className="text-white/80">
              Cheapest →{" "}
              <span className="font-semibold text-cyan-400">SURFACE</span>
            </div>
            <button className="px-4 py-2 rounded bg-gradient-to-r from-cyan-500 to-blue-500 text-black font-bold">
              Select Service
            </button>
          </div>
        </div>
      </div>
    </div>
  </Modal>;
};

export default ShippingMethodForm;
