import Modal from "../Common/Modal";
import Lottie from "lottie-react";
import successAnimation from "@/animations/success.json";
import { useEffect } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  status: "success" | "error";
}

const ConfirmModal = ({ isOpen, onClose, status }: Props) => {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {status === "success" && (
        <Lottie
          animationData={successAnimation}
          loop={false} // or false to play once
          autoplay={true} // optional
          style={{ width: 200, height: 200 }}
        />
      )}
    </Modal>
  );
};

export default ConfirmModal;
