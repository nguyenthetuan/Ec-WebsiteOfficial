import Modal from "../Common/Modal";
import Lottie from "lottie-react";
import successAnimation from "@/animations/success.json";
import { useEffect, useState } from "react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  status: "success" | "error";
}

const ConfirmModal = ({ isOpen, onClose, status }: Props) => {
  const [animationKey, setAnimationKey] = useState(0);

  useEffect(() => {
    if (isOpen) {
      // 🔁 Force Lottie to re-mount
      setAnimationKey((prev) => prev + 1);

      const timer = setTimeout(() => {
        onClose();
      }, 3000);

      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      {status === "success" && (
        <Lottie
          key={animationKey} // 👈 This ensures animation restarts
          animationData={successAnimation}
          loop={false}
          autoplay={true}
          style={{ width: 200, height: 200 }}
        />
      )}
    </Modal>
  );
};

export default ConfirmModal;
