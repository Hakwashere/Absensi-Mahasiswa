import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaSave,
  FaArrowLeft,
  FaSpinner,
  FaUser,
  FaIdCard,
  FaCalendarAlt,
  FaClipboardCheck,
  FaComment,
  FaCheckCircle,
  FaTimesCircle,
  FaMedkit,
  FaBan,
} from "react-icons/fa";

const AbsensiForm = ({ initialData, onSubmit, isEdit }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [formData, setFormData] = useState({
    nama: "",
    nim: "",
    tanggal: new Date().toISOString().split("T")[0],
    status: "Hadir",
    keterangan: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormData({
        nama: initialData.nama || "",
        nim: initialData.nim || "",
        tanggal: initialData.tanggal?.split("T")[0] || "",
        status: initialData.status || "Hadir",
        keterangan: initialData.keterangan || "",
      });
    }
  }, [initialData]);

  const validateForm = () => {
    const newErrors = {};
    if (!formData.nama.trim()) newErrors.nama = "Name is required";
    if (!formData.nim.trim()) newErrors.nim = "Student ID is required";
    if (!formData.tanggal) newErrors.tanggal = "Date is required";
    if (!formData.status) newErrors.status = "Status is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setLoading(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      console.error("Error submitting form:", error);
    } finally {
      setLoading(false);
    }
  };

  const statusOptions = [
    {
      value: "Hadir",
      label: "Present",
      icon: <FaCheckCircle />,
      gradient: "from-emerald-400 to-green-500",
      shadow: "shadow-emerald-500/30",
    },
    {
      value: "Izin",
      label: "Permitted",
      icon: <FaTimesCircle />,
      gradient: "from-amber-400 to-yellow-500",
      shadow: "shadow-amber-500/30",
    },
    {
      value: "Sakit",
      label: "Sick",
      icon: <FaMedkit />,
      gradient: "from-orange-400 to-orange-500",
      shadow: "shadow-orange-500/30",
    },
    {
      value: "Alpha",
      label: "Absent",
      icon: <FaBan />,
      gradient: "from-red-400 to-rose-500",
      shadow: "shadow-red-500/30",
    },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Name Input */}
      <div className="fade-in" style={{ animationDelay: "0.1s" }}>
        <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
          <FaUser className="text-indigo-500" />
          <span>Student Name</span>
          <span className="text-red-500">*</span>
        </label>
        <div className="relative group">
          <input
            type="text"
            name="nama"
            value={formData.nama}
            onChange={handleChange}
            placeholder="Enter full name"
            className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 outline-none ${
              errors.nama
                ? "border-red-400 bg-red-50 focus:border-red-500"
                : "border-gray-200 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
            }`}
          />
          <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-focus-within:opacity-10 transition-opacity pointer-events-none"></div>
        </div>
        {errors.nama && (
          <p className="mt-2 text-sm text-red-500 flex items-center space-x-1">
            <FaTimesCircle />
            <span>{errors.nama}</span>
          </p>
        )}
      </div>

      {/* NIM Input */}
      <div className="fade-in" style={{ animationDelay: "0.2s" }}>
        <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
          <FaIdCard className="text-purple-500" />
          <span>Student ID (NIM)</span>
          <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="nim"
          value={formData.nim}
          onChange={handleChange}
          placeholder="Enter student ID"
          className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 outline-none ${
            errors.nim
              ? "border-red-400 bg-red-50"
              : "border-gray-200 focus:border-purple-500 focus:ring-4 focus:ring-purple-500/10"
          }`}
        />
        {errors.nim && (
          <p className="mt-2 text-sm text-red-500 flex items-center space-x-1">
            <FaTimesCircle />
            <span>{errors.nim}</span>
          </p>
        )}
      </div>

      {/* Date Input */}
      <div className="fade-in" style={{ animationDelay: "0.3s" }}>
        <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
          <FaCalendarAlt className="text-pink-500" />
          <span>Date</span>
          <span className="text-red-500">*</span>
        </label>
        <input
          type="date"
          name="tanggal"
          value={formData.tanggal}
          onChange={handleChange}
          className={`w-full px-5 py-4 rounded-xl border-2 transition-all duration-300 outline-none ${
            errors.tanggal
              ? "border-red-400 bg-red-50"
              : "border-gray-200 focus:border-pink-500 focus:ring-4 focus:ring-pink-500/10"
          }`}
        />
        {errors.tanggal && (
          <p className="mt-2 text-sm text-red-500 flex items-center space-x-1">
            <FaTimesCircle />
            <span>{errors.tanggal}</span>
          </p>
        )}
      </div>

      {/* Status Selection */}
      <div className="fade-in" style={{ animationDelay: "0.4s" }}>
        <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-3">
          <FaClipboardCheck className="text-emerald-500" />
          <span>Attendance Status</span>
          <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {statusOptions.map((option) => (
            <label
              key={option.value}
              className={`relative cursor-pointer group`}
            >
              <input
                type="radio"
                name="status"
                value={option.value}
                checked={formData.status === option.value}
                onChange={handleChange}
                className="sr-only peer"
              />
              <div
                className={`p-4 rounded-xl border-2 transition-all duration-300 text-center
                ${
                  formData.status === option.value
                    ? `bg-gradient-to-r ${option.gradient} border-transparent text-white shadow-lg ${option.shadow} scale-105`
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-md"
                }`}
              >
                <div
                  className={`text-2xl mb-2 flex justify-center ${
                    formData.status === option.value
                      ? "text-white"
                      : "text-gray-400"
                  }`}
                >
                  {option.icon}
                </div>
                <span
                  className={`text-sm font-semibold ${
                    formData.status === option.value
                      ? "text-white"
                      : "text-gray-600"
                  }`}
                >
                  {option.label}
                </span>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Notes Input */}
      <div className="fade-in" style={{ animationDelay: "0.5s" }}>
        <label className="flex items-center space-x-2 text-sm font-semibold text-gray-700 mb-2">
          <FaComment className="text-blue-500" />
          <span>Notes (Optional)</span>
        </label>
        <textarea
          name="keterangan"
          value={formData.keterangan}
          onChange={handleChange}
          rows="4"
          placeholder="Add additional notes if needed..."
          className="w-full px-5 py-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all duration-300 outline-none resize-none"
        ></textarea>
      </div>

      {/* Buttons */}
      <div
        className="flex flex-col sm:flex-row gap-4 pt-6 fade-in"
        style={{ animationDelay: "0.6s" }}
      >
        <button
          type="button"
          onClick={() => navigate("/")}
          className="flex items-center justify-center space-x-2 px-6 py-4 rounded-xl font-semibold text-gray-600 bg-gray-100 hover:bg-gray-200 transition-all duration-300 group"
        >
          <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
          <span>Back</span>
        </button>
        <button
          type="submit"
          disabled={loading}
          className="flex-1 flex items-center justify-center space-x-2 px-6 py-4 rounded-xl font-semibold text-white bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 disabled:opacity-50 disabled:cursor-not-allowed ripple"
        >
          {loading ? (
            <>
              <FaSpinner className="animate-spin" />
              <span>Saving...</span>
            </>
          ) : (
            <>
              <FaSave />
              <span>{isEdit ? "Update Record" : "Save Record"}</span>
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default AbsensiForm;
