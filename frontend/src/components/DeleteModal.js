import React from "react";
import {
  FaExclamationTriangle,
  FaTimes,
  FaTrash,
  FaUser,
  FaIdCard,
  FaCalendar,
} from "react-icons/fa";

const DeleteModal = ({ isOpen, onClose, onConfirm, data }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="relative w-full max-w-md scale-in">
        <div className="liquid-glass-white rounded-3xl overflow-hidden shadow-2xl">
          {/* Header with Gradient */}
          <div className="bg-gradient-to-r from-red-500 to-rose-600 px-6 py-8 text-center relative overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
            <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

            <div className="relative">
              <div className="inline-flex p-4 bg-white/20 rounded-full mb-4">
                <FaExclamationTriangle className="text-white text-3xl animate-pulse" />
              </div>
              <h3 className="text-xl font-bold text-white">Confirm Deletion</h3>
              <p className="text-red-100 text-sm mt-1">
                This action cannot be undone
              </p>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
            >
              <FaTimes className="text-white" />
            </button>
          </div>

          {/* Body */}
          <div className="p-6">
            <p className="text-center text-gray-600 mb-4">
              Are you sure you want to delete this attendance record?
            </p>

            {data && (
              <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-5 border border-gray-200">
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-indigo-100 rounded-lg">
                    <FaUser className="text-indigo-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Name</p>
                    <p className="font-semibold text-gray-800">{data.nama}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 mb-3">
                  <div className="p-2 bg-purple-100 rounded-lg">
                    <FaIdCard className="text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Student ID</p>
                    <p className="font-semibold text-gray-800">{data.nim}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-pink-100 rounded-lg">
                    <FaCalendar className="text-pink-600" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Date</p>
                    <p className="font-semibold text-gray-800">
                      {data.tanggal}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center space-x-3 p-6 pt-0">
            <button
              onClick={onClose}
              className="flex-1 px-6 py-3 rounded-xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 flex items-center justify-center space-x-2 px-6 py-3 rounded-xl font-semibold text-white bg-gradient-to-r from-red-500 to-rose-600 hover:from-red-600 hover:to-rose-700 transition-all duration-300 shadow-lg shadow-red-500/30 hover:shadow-red-500/50 ripple"
            >
              <FaTrash />
              <span>Delete</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DeleteModal;
