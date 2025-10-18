"use client";
import Modal from "@/components/Common/Modal";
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
  // const { data } = useOderDetail({ id: id });
  // console.log("data", data);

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
      className="bg-[#111827]"
      key={id}
    >
      placeholder
    </Modal>
  );
});

export default ModalDetailOrder;
