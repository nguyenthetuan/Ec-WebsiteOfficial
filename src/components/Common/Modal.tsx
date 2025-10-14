import { useEffect } from "react";
import React, { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  onClose?: () => void;
  children: ReactNode;
  width?: number | string;
  height?: number | string;
  background?: string; // ✅ thêm props background
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  width = "auto",
  height = "auto",
  background = "bg-white", // ✅ giá trị mặc định nếu không truyền
}) => {
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (!(event.target as HTMLElement).closest(".modal-content")) {
        if (onClose) onClose();
      }
    }

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  return (
    <div
      className={`${
        isOpen ? "z-99999" : "hidden"
      } fixed inset-0 flex items-center justify-center bg-dark/30 sm:px-8 px-4`}
    >
      <div
        className={`max-w-[1100px] rounded-xl shadow-3 p-7.5 relative modal-content ${background}`} // ✅ gắn background class vào đây
        style={{
          width: typeof width === "number" ? `${width}px` : width,
          height: typeof height === "number" ? `${height}px` : height,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
