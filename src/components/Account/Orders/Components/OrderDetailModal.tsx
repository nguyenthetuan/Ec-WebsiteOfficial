"use client";

import Modal from "@/components/Common/Modal";
import axios from "axios";
import {
  X,
  ExternalLink,
  Truck,
  CheckCircle2,
  RefreshCcw,
  Clock,
} from "lucide-react";
import { useEffect } from "react";
import useSWR from "swr";

const fetcher = (url: string) => axios.get(url).then((res) => res.data.data);

interface Props {
  isOpen: boolean;
  onClose: () => void;
  orderId: number;
}

export default function OrderDetailModal({ isOpen, onClose, orderId }: Props) {
  const { data, isLoading } = useSWR(`/api/order/${orderId}`, fetcher);

  function getStatusStyle(status: string | number) {
    const name =
      typeof status === "number"
        ? ["Processing", "Paid", "Shipped", "Completed"][
            Math.max(0, Math.min(3, status))
          ]
        : status;
    switch (name) {
      case "Processing":
        return "bg-amber-500/20 text-amber-400";
      case "Paid":
        return "bg-teal-500/20 text-teal-400";
      case "Shipped":
        return "bg-blue-500/20 text-blue-400";
      case "Completed":
        return "bg-green-500/20 text-green-400";
      default:
        return "bg-white/10 text-white/60";
    }
  }

  const order = data || [];

  useEffect(() => {
    console.log("Data: ", data);
  }, [data]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <div className="w-full max-w-2xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900 border-b border-white/10 flex justify-between items-center px-6 py-4 z-10">
          <h2 className="text-2xl font-bold text-white pixel-font">
            Order Details
          </h2>
          <button
            onClick={onClose}
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Close modal"
            title="Close (ESC)"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 bg-gray-900">
          <div className="grid grid-cols-2 gap-4">
            <Detail label="Order ID" value="ORD-704080" />
            <Detail label="Date" value="10/30/2025, 10:58:24 AM" />
            <div>
              <p className="text-white/60 text-sm">Status</p>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                    order.PaymentStatus
                  )}`}
                >
                  {typeof order.PaymentStatus === "number"
                    ? ["Processing", "Paid", "Shipped", "Completed"][
                        order.PaymentStatus
                      ]
                    : order.PaymentStatus}
                </span>
              </div>
            </div>
            <Detail label="Total" value="$24.00" />
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white pixel-font">Items</h3>
            <div className="bg-white/5 p-3 rounded-lg">
              <div className="flex items-center space-x-4">
                <button className="flex-shrink-0 relative group">
                  <img
                    src="https://images.pexels.com/photos/90946/pexels-photo-90946.jpeg?auto=compress&cs=tinysrgb&w=300"
                    alt="Panasonic LUMIX DC-FZ85D-K [Black] Digital Camera"
                    className="w-16 h-16 object-cover rounded transition-opacity group-hover:opacity-75"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-6 h-6 text-white drop-shadow-lg" />
                  </div>
                </button>

                <div className="flex-1">
                  <button className="font-medium text-white hover:text-cyan-400 transition-colors text-left flex items-center gap-2 group">
                    Panasonic LUMIX DC-FZ85D-K [Black] Digital Camera
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                  <p className="text-white/60 text-sm">1 × $NaN</p>
                </div>
                <p className="font-bold text-white">$NaN</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-xl font-bold text-white pixel-font">
                Shipping
              </h3>
              <ShippingInfo label="Service" value="Air Parcel" />
              <ShippingInfo label="Cost" value="$24.00" />
              <ShippingInfo label="ETA" value="6–10 days" />
              <ShippingInfo label="Tracking #" value="JP96704567" />
              <button className="mt-2 inline-flex items-center space-x-2 rounded-lg border border-white/20 px-3 py-2 text-xs text-white/70 hover:border-cyan-400/40 hover:text-cyan-200 transition-colors">
                <Truck className="h-3 w-3" />
                <span>Copy tracking number</span>
              </button>
            </div>

            <div>
              <h3 className="text-xl font-bold text-white pixel-font">
                Coverage
              </h3>
              <ShippingInfo label="Plan" value="none" />
              <ShippingInfo label="Fee" value="$0.00" />
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xl font-bold text-white pixel-font">
              Progress
            </h3>
            <ol className="space-y-2">
              <ProgressItem
                icon={<CheckCircle2 className="h-4 w-4" />}
                color="bg-green-500/20 text-green-300"
                title="Payment completed"
                date="10/30/2025"
                desc="Your card or PayPal payment has been approved."
              />
              <ProgressItem
                icon={<CheckCircle2 className="h-4 w-4" />}
                color="bg-green-500/20 text-green-300"
                title="Inspecting at domestic warehouse"
                date="10/31/2025"
                desc="Consolidating and inspecting items in Japan."
              />
              <ProgressItem
                icon={<RefreshCcw className="h-4 w-4" />}
                color="bg-cyan-500/20 text-cyan-200"
                title="In international transit"
                date="11/1/2025"
                desc="Handed over to the international carrier. Tracking number: JP96704567"
              />
              <ProgressItem
                icon={<Clock className="h-4 w-4" />}
                color="bg-white/10 text-white/50"
                title="Delivered"
                date="11/2/2025"
                desc="The local courier has confirmed delivery."
              />
            </ol>
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white pixel-font">Payment</h3>
            <PaymentInfo label="Method" value="card" />
            <PaymentInfo label="Card" value="**** **** **** 2312" />
            <PaymentInfo label="Auth ID" value="CARD-704080" />
          </div>

          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white pixel-font">Ship To</h3>
            <PaymentInfo label="Name" value="213123" />
            <PaymentInfo label="Address" value="23, 123, 123, 123" />
          </div>

          <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
            <button className="flex items-center space-x-2 rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-black hover:bg-cyan-400 transition-colors">
              <RefreshCcw className="h-4 w-4" />
              <span>Add back to cart</span>
            </button>
            <button
              onClick={onClose}
              className="flex-1 flex items-center justify-center space-x-2 rounded-lg border border-white/20 px-4 py-2 text-sm text-white/70 hover:border-cyan-400/40 hover:text-cyan-200 hover:bg-white/5 transition-colors"
            >
              <span>Close</span>
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}

function Detail({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-white/60 text-sm">{label}</p>
      <p className="font-bold text-white">{value}</p>
    </div>
  );
}

function ShippingInfo({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-white/60 text-sm">
      {label}: <span className="font-bold text-white">{value}</span>
    </p>
  );
}

function PaymentInfo({ label, value }: { label: string; value: string }) {
  return (
    <p className="text-white/60 text-sm">
      {label}: <span className="font-bold text-white">{value}</span>
    </p>
  );
}

function ProgressItem({
  icon,
  color,
  title,
  date,
  desc,
}: {
  icon: React.ReactNode;
  color: string;
  title: string;
  date: string;
  desc: string;
}) {
  return (
    <li className="rounded-xl border border-white/10 bg-white/5 p-3">
      <div className="flex items-start gap-3">
        <span
          className={`mt-1 flex h-8 w-8 items-center justify-center rounded-full ${color}`}
        >
          {icon}
        </span>
        <div className="flex-1">
          <div className="flex items-center justify-between">
            <p className="text-sm font-semibold text-white">{title}</p>
            <span className="text-xs text-white/50">{date}</span>
          </div>
          <p className="text-xs text-white/60 mt-1">{desc}</p>
        </div>
      </div>
    </li>
  );
}
