import React from "react";
import { useNavigate } from "react-router-dom";
import { FaPlusCircle } from "react-icons/fa";
import AbsensiForm from "../components/AbsensiForm";
import { createAbsensi } from "../services/api";

const TambahAbsensi = () => {
  const navigate = useNavigate();

  const handleSubmit = async (formData) => {
    try {
      await createAbsensi(formData);
      navigate("/");
    } catch (error) {
      alert("Failed to add record: " + (error.message || "Unknown error"));
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Animated Background Circles */}
      <ul className="animated-circles">
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
        <li></li>
      </ul>

      <div className="relative z-10 pt-24 pb-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="liquid-glass-white rounded-3xl overflow-hidden shadow-2xl fade-in">
            {/* Header */}
            <div className="relative bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 px-8 py-10 overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

              <div className="relative flex items-center space-x-4">
                <div className="p-4 bg-white/20 rounded-2xl">
                  <FaPlusCircle className="text-white text-3xl" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white glow-text">
                    New Attendance
                  </h1>
                  <p className="text-white/80 mt-1">
                    Record student attendance quickly and easily
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-8">
              <AbsensiForm onSubmit={handleSubmit} isEdit={false} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TambahAbsensi;
