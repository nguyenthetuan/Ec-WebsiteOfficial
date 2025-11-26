// "use client";
// import React, {
//   useState,
//   useImperativeHandle,
//   forwardRef,
//   useEffect,
// } from "react";
// import Modal from "../Common/Modal";

// const ModalBilling = forwardRef((props, ref) => {
//   const [showModal, setShowModal] = useState(false);
//   const [dimensions, setDimensions] = useState({
//     width: typeof window !== "undefined" ? window.innerWidth : 0,
//     height: typeof window !== "undefined" ? window.innerHeight : 0,
//   });

//   const handleCloseModal = () => setShowModal(false);
//   const handleOpenModal = () => setShowModal(true);

//   useImperativeHandle(ref, () => ({
//     open: handleOpenModal,
//     close: handleCloseModal,
//   }));

//   // 🧭 Lắng nghe thay đổi kích thước cửa sổ để responsive
//   useEffect(() => {
//     const handleResize = () => {
//       setDimensions({
//         width: window.innerWidth,
//         height: window.innerHeight,
//       });
//     };

//     window.addEventListener("resize", handleResize);
//     return () => window.removeEventListener("resize", handleResize);
//   }, []);

//   const { width, height } = dimensions;

//   return (
//     <Modal
//       isOpen={showModal}
//       onClose={handleCloseModal}
//       height={height - 100}
//       width={width < 768 ? width - 40 : width / 2} // Mobile: gần full, Desktop: 1/2
//       className="bg-white"
//     >
//       <div className="w-full h-full overflow-y-auto px-4 sm:px-6 py-6">
//         <h2 className="font-semibold text-dark text-xl sm:text-2xl mb-6">
//           Billing details
//         </h2>

//         {/* Form grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-6">
//           {/* First Name */}
//           <div className="w-full">
//             <label htmlFor="firstName" className="block mb-2 font-medium">
//               First Name <span className="text-red">*</span>
//             </label>
//             <input
//               type="text"
//               id="firstName"
//               placeholder="Jhon"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Last Name */}
//           <div className="w-full">
//             <label htmlFor="lastName" className="block mb-2 font-medium">
//               Last Name <span className="text-red">*</span>
//             </label>
//             <input
//               type="text"
//               id="lastName"
//               placeholder="Deo"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Company Name */}
//           <div className="w-full">
//             <label htmlFor="companyName" className="block mb-2 font-medium">
//               Company Name
//             </label>
//             <input
//               type="text"
//               id="companyName"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Country/Region */}
//           <div className="w-full">
//             <label htmlFor="country" className="block mb-2 font-medium">
//               Country / Region <span className="text-red">*</span>
//             </label>
//             <select
//               id="country"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             >
//               <option value="au">Australia</option>
//               <option value="us">America</option>
//               <option value="uk">England</option>
//             </select>
//           </div>

//           {/* Street Address */}
//           <div className="sm:col-span-2 w-full">
//             <label htmlFor="address" className="block mb-2 font-medium">
//               Street Address <span className="text-red">*</span>
//             </label>
//             <input
//               type="text"
//               id="address"
//               placeholder="House number and street name"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//             <input
//               type="text"
//               id="address2"
//               placeholder="Apartment, suite, unit, etc. (optional)"
//               className="mt-3 w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Town/City */}
//           <div className="w-full">
//             <label htmlFor="town" className="block mb-2 font-medium">
//               Town / City <span className="text-red">*</span>
//             </label>
//             <input
//               type="text"
//               id="town"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Country */}
//           <div className="w-full">
//             <label htmlFor="countryName" className="block mb-2 font-medium">
//               Country
//             </label>
//             <input
//               type="text"
//               id="countryName"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Phone */}
//           <div className="w-full">
//             <label htmlFor="phone" className="block mb-2 font-medium">
//               Phone <span className="text-red">*</span>
//             </label>
//             <input
//               type="text"
//               id="phone"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Email */}
//           <div className="w-full">
//             <label htmlFor="email" className="block mb-2 font-medium">
//               Email Address <span className="text-red">*</span>
//             </label>
//             <input
//               type="email"
//               id="email"
//               className="w-full rounded-md border border-gray-300 bg-gray-50
//                          px-4 py-2 outline-none focus:ring-2 focus:ring-blue-400"
//             />
//           </div>

//           {/* Checkbox */}
//           <div className="sm:col-span-2 flex items-center">
//             <input type="checkbox" id="createAccount" className="mr-2" />
//             <label htmlFor="createAccount" className="text-sm">
//               Create an Account
//             </label>
//           </div>
//         </div>
//       </div>
//     </Modal>
//   );
// });

// export default ModalBilling;
