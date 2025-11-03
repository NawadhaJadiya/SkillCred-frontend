import React, { useState } from 'react';
import { createPortal } from 'react-dom';

// Dialog component to be rendered using createPortal
const Dialog = ({ message, isOpen, onClose }) => {
  if (!isOpen) return null;

  // Use createPortal to render the dialog outside the main DOM hierarchy
  // at the end of the <body>, which helps with stacking contexts (z-index).
  return createPortal(
    <div
      className="fixed inset-0 bg-gray-900 bg-opacity-70 flex items-center justify-center p-4 z-50 transition-opacity duration-300"
      // Click the overlay to close
      onClick={onClose}
    >
      {/* Dialog Card */}
      <div
        className="bg-white dark:bg-gray-800 rounded-xl shadow-2xl w-full max-w-sm md:max-w-md p-6 transform scale-100 transition-transform duration-300 ease-out"
        // Stop click event propagation to prevent the dialog from closing when clicking inside it
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-xl font-bold text-gray-900 dark:text-white">Notification</h2>
          {/* Close Button */}
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors p-1 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
            aria-label="Close dialog"
          >
            {/* SVG for Close Icon (X) */}
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Message Content */}
        <p className="text-gray-600 dark:text-gray-300 mb-6 border-l-4 border-indigo-500 pl-3 py-1 bg-indigo-50 dark:bg-gray-700 rounded-r-md">
          {message}
        </p>

        {/* Primary Action Button */}
        <div className="flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition duration-150 shadow-md hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Acknowledge
          </button>
        </div>
      </div>
    </div>,
    // Target for the portal (must be available in the DOM, usually document.body)
    document.body
  );
};