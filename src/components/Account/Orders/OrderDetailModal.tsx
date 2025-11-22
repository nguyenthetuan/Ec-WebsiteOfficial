"use client";

import AddToCartButton from "@/components/Cart/AddToCartButton";
import Modal from "@/components/Common/Modal";
import RatingStar from "@/components/Common/RatingStar";
import Loading from "@/components/UI/Loading";
import { setNotifyMessage } from "@/lib/store/notifySlice";
import { OrderData, OrderProduct } from "@/types/order";
import { CreateReview } from "@/types/review";
import { formatDateTime } from "@/utils";
import axios from "axios";
import {
  X,
  ExternalLink,
  Truck,
  CheckCircle2,
  RefreshCcw,
  Star,
  Send,
  Loader2,
} from "lucide-react";
import Image from "next/image";
import { useState } from "react";
import { useDispatch } from "react-redux";
import useSWR from "swr";
import useSWRMutation from "swr/mutation";

const fetcher = (url: string) => axios.get(url).then((res) => res.data.data);
const postReview = async (url: string, { arg }: { arg: CreateReview }) => {
  const res = await axios.post(url, arg);
  return res.data;
};

interface Props {
  isOpen: boolean;
  onClose: () => void;
  orderId: number;
}

export default function OrderDetailModal({ isOpen, onClose, orderId }: Props) {
  const dispatch = useDispatch();
  const { data, isLoading, error } = useSWR(
    isOpen && orderId ? `/api/order/${orderId}` : null,
    fetcher
  );

  const { trigger, isMutating } = useSWRMutation(
    "/api/review/create",
    postReview
  );

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [openReview, setOpenReview] = useState(false);

  function showNotify(message: string, severity: "success" | "error") {
    dispatch(setNotifyMessage({ notifyMessage: message, severity }));
  }

  function getStatusStyle(status: string | number) {
    const name =
      typeof status === "number"
        ? [
            "Awaiting Arrival",
            "In Warehouse",
            "Awaiting Payment",
            "Packing",
            "Shipped",
            "Cancelled",
          ][Math.max(0, Math.min(5, status))]
        : status;

    switch (name) {
      case "Awaiting Arrival":
        return "bg-amber-500/20 text-amber-400";
      case "In Warehouse":
        return "bg-cyan-500/20 text-cyan-400";
      case "Awaiting Payment":
        return "bg-yellow-500/20 text-yellow-400";
      case "Packing":
        return "bg-blue-500/20 text-blue-400";
      case "Shipped":
        return "bg-indigo-500/20 text-indigo-400";
      case "Cancelled":
        return "bg-red-500/20 text-red-400";
      default:
        return "bg-white/10 text-white/60";
    }
  }

  if (!isOpen) return null;

  if (isLoading) {
    return (
      <Modal isOpen={isOpen}>
        <div className="w-full max-w-4xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] flex items-center justify-center p-8">
          <Loading />
        </div>
      </Modal>
    );
  }

  if (error || !data) {
    return (
      <Modal isOpen={isOpen}>
        <div className="w-full max-w-4xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden">
          <div className="sticky top-0 bg-gray-900 border-b border-white/10 flex justify-between items-center px-6 py-4 z-10">
            <h2 className="text-2xl font-bold text-white pixel-font">
              Order Details
            </h2>
            <button
              onClick={onClose}
              className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6 text-center">
            <p className="text-white/60">Failed to load order details.</p>
            <button
              onClick={onClose}
              className="mt-4 px-4 py-2 bg-cyan-500 hover:bg-cyan-400 text-black rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </Modal>
    );
  }

  const order: OrderData = data?.Order || {};
  const product: OrderProduct = data?.Products?.[0] || {};
  const shippingAddress = data?.ShippingAddress || null;

  const handleCreateReview = async () => {
    try {
      await trigger({
        ProductId: product.ProductId,
        OrderId: order.ID,
        Rating: rating,
        Comment: comment,
      });

      showNotify(
        "Review has been posted! Thank you for sharing your feedback!",
        "success"
      );
      setOpenReview(false);
      setRating(0);
      setComment("");
    } catch {
      showNotify("Failed to post review. Please try again.", "error");
    }
  };

  return (
    <Modal isOpen={isOpen}>
      <div className="w-full max-w-2xl bg-gray-900 border border-white/10 rounded-2xl shadow-xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-gray-900 border-b border-white/10 flex justify-between items-center px-6 py-4 z-10">
          <h2 className="text-2xl font-bold text-white pixel-font">
            Order Details
          </h2>
          <button
            className="p-2 text-white/60 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Close modal"
            title="Close (ESC)"
          >
            <X onClick={onClose} className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6 bg-gray-900">
          {/* ORDER SUMMARY */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-white/60 text-sm">Order Code</p>
              <p className="font-bold text-white">{order.OrderCode}</p>
            </div>
            <div>
              <p className="text-white/60 text-sm">Date</p>
              <p className="font-bold text-white">
                {formatDateTime(order.CreatedDate)}
              </p>
            </div>
            <div>
              <p className="text-white/60 text-sm">Status</p>
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusStyle(
                    order.Status
                  )}`}
                >
                  {typeof order.Status === "number"
                    ? [
                        "Awaiting Arrival",
                        "In Warehouse",
                        "Awaiting Payment",
                        "Packing",
                        "Shipped",
                        "Cancelled",
                      ][order.Status]
                    : order.Status}
                </span>
              </div>
            </div>
            <div>
              <p className="text-white/60 text-sm">Total</p>
              <p className="font-bold text-white">
                {order.Currency === "USD" ? "$" : "¥"}
                {order.TotalAmount?.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) || order.TotalAmount?.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) || "0.00"}
              </p>
            </div>
          </div>

          {/* ITEMS */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white pixel-font">Items</h3>
            <div className="bg-white/5 p-3 rounded-lg">
              <div className="flex items-center space-x-4">
                <button className="flex-shrink-0 relative group">
                  <Image
                    src={product.ProductImage}
                    alt={product.Name_EN}
                    width={64}
                    height={64}
                    className="w-16 h-16 object-cover rounded transition-opacity group-hover:opacity-75"
                  />
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ExternalLink className="w-6 h-6 text-white drop-shadow-lg" />
                  </div>
                </button>

                <div className="flex-1">
                  <button className="font-medium text-white hover:text-cyan-400 transition-colors text-left flex items-center gap-2 group">
                    {product.Name_EN}
                    <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                  </button>
                </div>
                <p className="font-bold text-white">$ {product.TotalPrice}</p>
              </div>

              {order.Status === 4 && (
                <div className="mt-3 pt-3 border-t border-white/10 space-y-3">
                  <button
                    onClick={() => setOpenReview(true)}
                    className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 text-yellow-300 rounded-lg hover:from-yellow-500/30 hover:to-orange-500/30 transition-colors text-sm font-medium"
                  >
                    <Star className="w-4 h-4" />
                    Share your Pakku experience
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* REVIEW */}
          {openReview && (
            <div className="bg-white/5 p-3 rounded-lg">
              <div className="mb-5">
                <label className="block text-sm font-medium text-white/80 mb-2">
                  How would you rate your experience
                </label>
                <RatingStar rating={rating} onChange={setRating} size={40} />
              </div>
              <div>
                <label className="block text-sm font-medium text-white/80 mb-2">
                  Tell us about your experience
                </label>
                <textarea
                  placeholder="What did you like or dislike about this item and our service?"
                  className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-white/40 focus:border-cyan-400 focus:outline-none resize-none"
                  rows={4}
                  maxLength={500}
                  onChange={(e) => setComment(e.target.value)}
                />
              </div>
              <div className="border-t border-white/10 py-4 flex gap-3">
                <button
                  onClick={() => setOpenReview(false)}
                  className="flex-1 px-4 py-3 border border-white/20 rounded-lg text-white hover:bg-white/10 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Cancel
                </button>

                <button
                  onClick={handleCreateReview}
                  disabled={isMutating || rating === 0 || comment.length < 10}
                  className="flex-1 px-4 py-3 rounded-lg font-bold flex items-center justify-center gap-2 
             bg-blue-500 text-black 
             hover:from-cyan-400 hover:to-blue-400 transition-colors 
             disabled:bg-gray-500/50 disabled:text-gray-50  disabled:cursor-not-allowed"
                >
                  {isMutating ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      Submit Review
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* SHIPPING & COVERAGE */}
          <h3 className="text-xl font-bold text-white pixel-font">Shipping</h3>
          <div className="grid grid-cols-2 gap-2">
            <p className="text-white/60 text-sm col-span-1">
              Service:
              <p className="font-bold text-white text-lg">
                {order.ShippingMethod || "Standard"}
              </p>
            </p>
            <p className="text-white/60 text-sm col-span-1">
              Cost:{" "}
              <p className="font-bold text-white text-lg">
                {order.Currency === "USD" ? "$" : "¥"}
                {order.ShippingFee?.toLocaleString(undefined, {
                  minimumFractionDigits: 2,
                  maximumFractionDigits: 2,
                }) || "0.00"}
              </p>
            </p>
            {order.TrackingNumber && (
              <>
                <p className="text-white/60 text-sm">
                  Tracking #:
                  <p className="font-bold text-white text-lg">
                    {order.TrackingNumber}
                  </p>
                </p>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(order.TrackingNumber);
                    showNotify("Tracking number copied!", "success");
                  }}
                  className="mt-2 inline-flex items-center space-x-2 rounded-lg border border-white/20 px-3 py-2 text-xs text-white/70 hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  <Truck className="h-3 w-3" />
                  <span>Copy tracking number</span>
                </button>
              </>
            )}
          </div>

          {/* PROGRESS */}
          <div className="space-y-3">
            <h3 className="text-xl font-bold text-white pixel-font">
              Progress
            </h3>
            <ol className="space-y-2">
              {[
                {
                  title: "Payment completed",
                  date: "10/30/2025",
                  desc: "Your card or PayPal payment has been approved.",
                },
                {
                  title: "Inspecting at domestic warehouse",
                  date: "10/31/2025",
                  desc: "Consolidating and inspecting items in Japan.",
                },
                {
                  title: "In international transit",
                  date: "11/1/2025",
                  desc: "Handed over to the international carrier. Tracking number: JP96704567",
                },
                {
                  title: "Delivered",
                  date: "11/2/2025",
                  desc: "The local courier has confirmed delivery.",
                },
              ].map((p, i) => (
                <li
                  key={i}
                  className="rounded-xl border border-white/10 bg-white/5 p-3"
                >
                  <div className="flex items-start gap-3">
                    <span className="mt-1 flex h-8 w-8 items-center justify-center rounded-full bg-green-500/20 text-green-300">
                      <CheckCircle2 className="h-4 w-4" />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-semibold text-white">
                          {p.title}
                        </p>
                        <span className="text-xs text-white/50">{p.date}</span>
                      </div>
                      <p className="text-xs text-white/60 mt-1">{p.desc}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* PAYMENT */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white pixel-font">Payment</h3>
            <p className="text-white/60 text-sm">
              Method: <span className="font-bold text-white">
                {order.PaymentMethod || "N/A"}
              </span>
            </p>
            {order.CustomerNote && (
              <p className="text-white/60 text-sm">
                PayPal Order ID: <span className="font-bold text-white">
                  {order.CustomerNote}
                </span>
              </p>
            )}
          </div>

          {/* ADDRESS */}
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white pixel-font">Ship To</h3>
            {shippingAddress ? (
              <>
                <p className="text-white/60 text-sm">
                  Address:{" "}
                  <span className="font-bold text-white">
                    {[
                      shippingAddress.Address1,
                      shippingAddress.Address2,
                      shippingAddress.City,
                      shippingAddress.State,
                      shippingAddress.Country,
                      shippingAddress.PostalCode
                    ]
                      .filter(Boolean)
                      .join(", ")}
                  </span>
                </p>
                {shippingAddress.PostalCode && (
                  <p className="text-white/60 text-sm">
                    Postal Code: <span className="font-bold text-white">
                      {shippingAddress.PostalCode}
                    </span>
                  </p>
                )}
              </>
            ) : (
              <p className="text-white/60 text-sm">No shipping address available</p>
            )}
          </div>

          {/* FOOTER */}
          <div className="flex flex-wrap gap-3 pt-4 border-t border-white/10">
            <AddToCartButton
              className="!w-auto text-sm"
              productId={product.ProductId}
              text="ADD BACK TO CART"
            />
          </div>
        </div>
      </div>
    </Modal>
  );
}
