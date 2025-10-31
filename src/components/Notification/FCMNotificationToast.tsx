"use client";

import React, { useEffect } from 'react';
import { useFCM } from '@/hooks/useFCM';

const FCMNotificationToast: React.FC = () => {
  const { notification, clearNotification } = useFCM();
  const [show, setShow] = React.useState(false);

  useEffect(() => {
    if (notification) {
      setShow(true);
      
      // Auto hide after 8 seconds
      const timer = setTimeout(() => {
        setShow(false);
        setTimeout(clearNotification, 300); // Wait for animation to complete
      }, 8000);

      return () => clearTimeout(timer);
    }
  }, [notification, clearNotification]);

  if (!notification || !show) return null;

  const handleClose = () => {
    setShow(false);
    setTimeout(clearNotification, 300);
  };

  const handleClick = () => {
    // Handle notification click based on type
    if (notification.data?.paymentLink) {
      window.open(notification.data.paymentLink, '_blank');
    } else if (notification.data?.type === 'warehouse_bill' && notification.data.warehouseItemId) {
      window.location.href = `/warehouse/${notification.data.warehouseItemId}`;
    } else if (notification.data?.type === 'payment_success' && notification.data.orderCode) {
      window.location.href = `/orders/${notification.data.orderCode}`;
    }
    handleClose();
  };

  return (
    <div className="fixed top-20 right-4 z-50 max-w-md animate-slide-in-right">
      <div 
        className="bg-gradient-to-r from-cyan-500/20 to-blue-500/20 backdrop-blur-md border border-cyan-400/30 rounded-xl shadow-2xl p-4 cursor-pointer hover:scale-105 transition-transform"
        onClick={handleClick}
      >
        <div className="flex items-start gap-3">
          {/* Icon */}
          <div className="flex-shrink-0">
            <div className="w-10 h-10 bg-cyan-500 rounded-full flex items-center justify-center">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-6 w-6 text-white" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" 
                />
              </svg>
            </div>
          </div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-white mb-1">
              {notification.title}
            </p>
            <p className="text-sm text-white/80 break-words">
              {notification.body}
            </p>
            
            {/* Payment amount if available */}
            {notification.data?.amount && (
              <div className="mt-2 inline-block bg-yellow-500/20 border border-yellow-500/30 rounded-lg px-3 py-1">
                <span className="text-yellow-400 font-bold">
                  ${notification.data.amount}
                </span>
              </div>
            )}

            {/* Payment link button */}
            {notification.data?.paymentLink && (
              <button className="mt-2 text-xs text-cyan-400 hover:text-cyan-300 underline">
                Click to pay →
              </button>
            )}
          </div>

          {/* Close button */}
          <button 
            onClick={(e) => {
              e.stopPropagation();
              handleClose();
            }}
            className="flex-shrink-0 text-white/60 hover:text-white transition-colors"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              viewBox="0 0 20 20" 
              fill="currentColor"
            >
              <path 
                fillRule="evenodd" 
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" 
                clipRule="evenodd" 
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default FCMNotificationToast;

