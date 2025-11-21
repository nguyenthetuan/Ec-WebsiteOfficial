import React, { ReactNode } from "react";

interface ModalProps {
  isOpen: boolean;
  children: ReactNode;
  width?: number | string;
  height?: number | string;
  className?: string;
}

const Modal: React.FC<ModalProps> = ({
  isOpen,
  children,
  width = "auto",
  height = "auto",
  className = "",
}) => {
  return (
    <div
      className={`${
        isOpen ? "flex" : "hidden"
      } fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-99999`}
    >
      <div
        className={`rounded-xl shadow-3 relative modal-content ${className} p-10`}
        style={{
          maxWidth: typeof width === "number" ? `${width}px` : width,
          maxHeight: typeof height === "number" ? `${height}px` : height,
        }}
      >
        {children}
      </div>
    </div>
  );
};

export default Modal;
