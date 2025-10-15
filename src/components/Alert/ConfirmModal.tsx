import Modal from "../Common/Modal";
import Lottie from "lottie-react";
import successAnimation from "@/animations/success.json";
import { useEffect, useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  status: "success" | "error";
  message: string;
}

const ConfirmModal = ({ isOpen, onClose, status, message }: Props) => {
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    if (isOpen) {
      // 🔁 Force Lottie to re-mount
      setAnimationKey((prev) => prev + 1);

      const timer = setTimeout(() => {
        onClose();
      }, 2500);

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      className="bg-black/95 flex flex-col items-center"
    >
      {status === "success" && (
        <Lottie
          key={animationKey} // 👈 This ensures animation restarts
          animationData={successAnimation}
          loop={false}
          autoplay={true}
          style={{ width: 200, height: 200 }}
          className="bg-transparent"
        />
      )}
      <p className="text-white text-xl">{message}</p>
    </Modal>
  );
};

export default ConfirmModal;
