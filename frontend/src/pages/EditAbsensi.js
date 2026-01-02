import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaEdit } from "react-icons/fa";
import AbsensiForm from "../components/AbsensiForm";
import Loading from "../components/Loading";
import { getAbsensiById, updateAbsensi } from "../services/api";

const EditAbsensi = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [initialData, setInitialData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await getAbsensiById(id);
        setInitialData(response.data);
      } catch (err) {
        setError("Record not found");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleSubmit = async (formData) => {
    try {
      await updateAbsensi(id, formData);
      navigate("/");
    } catch (error) {
      alert("Failed to update record: " + (error.message || "Unknown error"));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <Loading />
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <div className="liquid-glass-white rounded-2xl p-10 text-center max-w-md mx-4">
          <div className="text-6xl mb-4">😕</div>
          <p className="text-red-600 text-xl font-semibold mb-4">{error}</p>
          <button
            onClick={() => navigate("/")}
            className="px-8 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all"
          >
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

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
            <div className="relative bg-gradient-to-r from-emerald-400 via-teal-500 to-cyan-500 px-8 py-10 overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2"></div>

              <div className="relative flex items-center space-x-4">
                <div className="p-4 bg-white/20 rounded-2xl">
                  <FaEdit className="text-white text-3xl" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold text-white glow-text">
                    Edit Attendance
                  </h1>
                  <p className="text-white/80 mt-1">
                    Update the attendance record details
                  </p>
                </div>
              </div>
            </div>

            {/* Form */}
            <div className="p-8">
              <AbsensiForm
                initialData={initialData}
                onSubmit={handleSubmit}
                isEdit={true}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EditAbsensi;
