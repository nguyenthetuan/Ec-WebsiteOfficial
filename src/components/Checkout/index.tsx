"use client";
import React, { useRef } from "react";
import Breadcrumb from "../Common/Breadcrumb";
import Login from "./Login";
import Shipping from "./Shipping";
import ShippingMethod from "./ShippingMethod";
import PaymentMethod from "./PaymentMethod";
import Coupon from "./Coupon";
import { Plus, Minus, Trash2 } from "lucide-react";
import IconButton from "../UI/IconButton";
import ModalBlling from "./ModalBilling";
const Checkout = () => {
  const refModalBilling = useRef(null);
  const openModal = () => {
    refModalBilling.current.open();
  };
  return (
    <>
      <section className="overflow-hidden py-20 bg-gray-2">
        <div className="max-w-[1200px] w-full mx-auto px-4 sm:px-8 xl:px-0">
          <form>
            <div className="flex flex-col lg:flex-row gap-7.5 xl:gap-11">
              {/* <!-- checkout left --> */}
              <div className="w-full">
                {/* <!-- login box --> */}

                <Login />
                {/* <Shipping /> */}
                {/* <div className="bg-white shadow-1 rounded-[10px] p-4 sm:p-8.5 mt-7.5">
                  <div>
                    <label htmlFor="notes" className="block mb-2.5">
                      Other Notes (optional)
                    </label>
                    <textarea
                      name="notes"
                      id="notes"
                      rows={5}
                      placeholder="Notes about your order, e.g. speacial notes for delivery."
                      className="rounded-md border border-gray-3 bg-gray-1 placeholder:text-dark-5 w-full p-5 outline-none duration-200 focus:border-transparent focus:shadow-input focus:ring-2 focus:ring-blue/20"
                    ></textarea>
                  </div>
                </div> */}
                <IconButton onClick={openModal} type="button" className="mt-2">
                  <Plus />
                  <h1>Billing details</h1>
                </IconButton>
                <ShippingMethod />
                <PaymentMethod />
              </div>

              {/* // <!-- checkout right --> */}
              <div className="max-w-[380px] w-full">
                {/* <!-- order list box --> */}
                <div className="bg-white shadow-1 rounded-[10px]">
                  <div className="border-b border-gray-3 py-3 px-4 sm:px-8.5">
                    <h3 className="font-medium text-xl text-dark">
                      Your Order
                    </h3>
                  </div>

                  <div className="pt-1.5 py-4 px-4 sm:px-8.5">
                    {/* <!-- title --> */}
                    <div className="flex items-center justify-between py-3 border-b border-gray-3">
                      <div>
                        <h4 className="font-medium text-dark">Product</h4>
                      </div>
                      <div>
                        <h4 className="font-medium text-dark text-right">
                          Subtotal
                        </h4>
                      </div>
                    </div>

                    {/* <!-- product item --> */}
                    <div className="flex items-center justify-between py-5 border-b border-gray-3">
                      <div>
                        <p className="text-dark">iPhone 14 Plus , 6/128GB</p>
                      </div>
                      <div>
                        <p className="text-dark text-right">$899.00</p>
                      </div>
                    </div>

                    {/* <!-- product item --> */}
                    <div className="flex items-center justify-between py-3 border-b border-gray-3">
                      <div>
                        <p className="text-dark">Asus RT Dual Band Router</p>
                      </div>
                      <div>
                        <p className="text-dark text-right">$129.00</p>
                      </div>
                    </div>

                    {/* <!-- product item --> */}
                    <div className="flex items-center justify-between py-5 border-b border-gray-3">
                      <div>
                        <p className="text-dark">Havit HV-G69 USB Gamepad</p>
                      </div>
                      <div>
                        <p className="text-dark text-right">$29.00</p>
                      </div>
                    </div>

                    {/* <!-- product item --> */}
                    <div className="flex items-center justify-between py-3 border-b border-gray-3">
                      <div>
                        <p className="text-dark">Shipping Fee</p>
                      </div>
                      <div>
                        <p className="text-dark text-right">$15.00</p>
                      </div>
                    </div>

                    {/* <!-- total --> */}
                    <div className="flex items-center justify-between pt-2">
                      <div>
                        <p className="font-medium text-lg text-dark">Total</p>
                      </div>
                      <div>
                        <p className="font-medium text-lg text-dark text-right">
                          $1072.00
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <Coupon />
                <button
                  type="submit"
                  className="w-full flex justify-center font-medium text-white bg-blue py-3 px-6 rounded-md ease-out duration-200 hover:bg-blue-dark mt-7.5"
                >
                  Process to Checkout
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
      <ModalBlling ref={refModalBilling} />
    </>
  );
};

export default Checkout;
