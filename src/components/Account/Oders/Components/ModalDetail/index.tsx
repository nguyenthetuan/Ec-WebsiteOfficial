"use client";
import Modal from "@/components/Common/Modal";
import { useOderDetail } from "@/hooks/oders/useOders";
import { formatMoney } from "@/utils/fomat/formatMoney";
import Image from "next/image";
import React, {
  useState,
  useImperativeHandle,
  forwardRef,
  useEffect,
} from "react";

const ModalDetailOrder = forwardRef((props, ref) => {
  const [showModal, setShowModal] = useState(false);
  const [dimensions, setDimensions] = useState({
    width: typeof window !== "undefined" ? window.innerWidth : 0,
    height: typeof window !== "undefined" ? window.innerHeight : 0,
  });
  const [id, setId] = useState(null);
  const { data } = useOderDetail({ id: id });
  console.log("data", data);

  const handleCloseModal = () => setShowModal(false);
  const handleOpenModal = () => setShowModal(true);

  useImperativeHandle(ref, () => ({
    open: (id) => {
      setId(id);
      handleOpenModal();
    },
    close: handleCloseModal,
  }));

  useEffect(() => {
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const { width, height } = dimensions;
  return (
    <Modal
      isOpen={showModal}
      onClose={handleCloseModal}
      height={height - 150}
      width={width < 768 ? width - 40 : width / 3}
      background="bg-[#111827]"
      key={id}
    >
      <div className="relative h-full w-full text-gray-200 p-4 bg-[#111827] overflow-y-auto">
        <div className="absolute inset-0 bg-[#111827] -z-10 rounded-xl" />
        <div className="flex justify-between items-center mb-4">
          <span className="px-3 py-1 bg-blue-600 text-white rounded-lg text-sm font-semibold">
            Processing
          </span>
          <span className="text-lg font-semibold">
            Total: {formatMoney(data?.Order?.GrandTotal)}
          </span>
        </div>
        <div className=" rounded-xl ">
          {data?.Products?.map((elm) => (
            <div
              key={elm.ProductId}
              className="flex items-center justify-between gap-4 p-2 bg-slate-800 rounded-md mt-0.5"
            >
              <div className="flex items-center gap-3">
                <div
                  className="relative bg-[#1f2937] flex items-center justify-center rounded-md"
                  style={{
                    width: 70, // ✅ tất cả ảnh có cùng khung
                    height: 70,
                    overflow: "hidden",
                    flexShrink: 0,
                  }}
                >
                  <Image
                    src={elm.ProductImage || "/image"}
                    alt={elm.ProductName}
                    fill
                    sizes="70px"
                    className="object-contain"
                  />
                </div>

                <p className="font-medium text-sm text-gray-200 leading-tight max-w-[200px] line-clamp-2">
                  {elm.ProductName}
                </p>
              </div>

              <p className="text-white font-semibold text-sm whitespace-nowrap">
                {formatMoney(elm.UnitPrice)}$
              </p>
            </div>
          ))}
        </div>
        <div className="flex flex-nowrap items-start gap-6 ">
          <div className="flex flex-1 flex-col items-start">
            <h3 className="text-xl font-bold text-white pixel-font">
              Shipping
            </h3>
            <p className="text-sm flex text-gray-500">
              Service: <span className="font-bold text-white ml-1">EMS</span>
            </p>
            <p className="text-sm text-gray-500">
              Cost:
              <span className="font-bold text-white ml-1">
                {" "}
                ${formatMoney(data?.Order?.ShippingFee)}
              </span>
            </p>
            <p className="text-sm text-gray-500">
              ETA:<span className="font-bold text-white ml-1"> 3–7 days</span>
            </p>
            <p className="text-sm text-gray-500">
              Tracking #:{" "}
              <span className="font-bold text-white ml-1">
                {" "}
                {data?.Order?.TrackingNumber}
              </span>
            </p>
            <button className="border border-gray-600 text-white px-3 py-1 rounded-md mt-2 hover:bg-gray-700">
              copy tracking number
            </button>
          </div>
          <div className="flex-col flex-1 colum justify-items-start items-center">
            <h3 className="text-xl font-bold text-white pixel-font">
              Coverage
            </h3>
            <p className="text-sm text-gray-500">
              Plan:
              <span className="font-bold text-white ml-1"> Inspection</span>
            </p>
            <p className="text-sm text-gray-500">
              Fee:
              <span className="font-bold text-white ml-1"> $5.00</span>
            </p>
          </div>
        </div>

        {/* Progress */}
        <div className="mb-5">
          <h3 className="font-semibold mb-2">Progress</h3>
          <div className="space-y-3">
            {[
              {
                title: "Payment completed",
                desc: "Your card or PayPal payment has been approved.",
                date: "10/9/2025",
              },
              {
                title: "Inspecting at domestic warehouse",
                desc: "Consolidating and inspecting items in Japan.",
                date: "10/10/2025",
              },
              {
                title: "In international transit",
                desc: "Handed over to the international carrier. Tracking number: JP70971899.",
                date: "10/11/2025",
              },
              {
                title: "Delivered",
                desc: "The local courier has confirmed delivery.",
                date: "10/12/2025",
              },
            ].map((step, i) => (
              <div
                key={i}
                className=" rounded-xl p-3  transition bg-slate-800 "
              >
                <div className="flex justify-between items-center mb-1">
                  <p className="font-medium">{step.title}</p>
                  <span className="text-xs text-gray-500">{step.date}</span>
                </div>
                <p className="text-sm text-gray-700 text-left">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
        <div className=" rounded-xl p-3  mb-4 justify-items-start">
          <h3 className="text-xl font-bold text-white pixel-font">Payment</h3>
          <p className="text-sm text-gray-700">
            Method: {data?.Order?.PaymentMethod}
          </p>
          <p className="text-sm text-gray-700">Auth ID: PAYPAL-971899</p>
        </div>
        <div className=" rounded-xl p-3 justify-items-start">
          <h3 className="font-semibold mb-1">Ship To</h3>
          <p className="text-sm text-gray-700 italic">
            [Your shipping address]
          </p>
        </div>
      </div>
    </Modal>
  );
});

export default ModalDetailOrder;
