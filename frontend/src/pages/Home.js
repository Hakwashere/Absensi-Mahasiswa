import React, { useState, useEffect, useCallback } from "react";
import { Link } from "react-router-dom";
import {
  FaPlus,
  FaSearch,
  FaSync,
  FaUsers,
  FaCheckCircle,
  FaTimesCircle,
  FaMedkit,
  FaBan,
  FaFilter,
  FaCalendarAlt,
} from "react-icons/fa";
import AbsensiList from "../components/AbsensiList";
import DeleteModal from "../components/DeleteModal";
import Loading from "../components/Loading";
import { getAllAbsensi, deleteAbsensi } from "../services/api";

const Home = () => {
  const [absensi, setAbsensi] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterDate, setFilterDate] = useState("");
  const [deleteModal, setDeleteModal] = useState({ isOpen: false, data: null });
  const [notification, setNotification] = useState(null);

  const fetchAbsensi = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const params = {};
      if (searchTerm) params.search = searchTerm;
      if (filterStatus) params.status = filterStatus;
      if (filterDate) params.tanggal = filterDate;

      const response = await getAllAbsensi(params);
      setAbsensi(response.data || []);
    } catch (err) {
      setError("Failed to load data. Make sure the backend is running.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, filterStatus, filterDate]);

  useEffect(() => {
    fetchAbsensi();
  }, [fetchAbsensi]);

  const showNotification = (message, type = "success") => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDelete = async () => {
    try {
      await deleteAbsensi(deleteModal.data.id);
      setAbsensi((prev) =>
        prev.filter((item) => item.id !== deleteModal.data.id)
      );
      showNotification("Record deleted successfully!", "success");
    } catch (err) {
      showNotification("Failed to delete record!", "error");
    } finally {
      setDeleteModal({ isOpen: false, data: null });
    }
  };

  const resetFilters = () => {
    setSearchTerm("");
    setFilterStatus("");
    setFilterDate("");
  };

  const stats = {
    total: absensi.length,
    hadir: absensi.filter((a) => a.status === "Hadir").length,
    izin: absensi.filter((a) => a.status === "Izin").length,
    sakit: absensi.filter((a) => a.status === "Sakit").length,
    alpha: absensi.filter((a) => a.status === "Alpha").length,
  };

  const StatCard = ({ icon: Icon, label, value, gradient, delay }) => (
    <div
      className={`relative overflow-hidden rounded-2xl p-5 bg-gradient-to-br ${gradient} text-white hover-lift fade-in`}
      style={{ animationDelay: delay }}
    >
      <div className="absolute top-0 right-0 w-20 h-20 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2"></div>
      <div className="relative">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-sm font-medium">{label}</p>
            <p className="text-3xl font-bold mt-1">{value}</p>
          </div>
          <div className="p-3 bg-white/20 rounded-xl">
            <Icon className="text-2xl" />
          </div>
        </div>
      </div>
    </div>
  );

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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Notification */}
          {notification && (
            <div
              className={`fixed top-24 right-4 z-50 px-6 py-4 rounded-xl shadow-2xl scale-in flex items-center space-x-2 ${
                notification.type === "success"
                  ? "bg-gradient-to-r from-emerald-500 to-green-600 text-white"
                  : "bg-gradient-to-r from-red-500 to-rose-600 text-white"
              }`}
            >
              {notification.type === "success" ? (
                <FaCheckCircle />
              ) : (
                <FaTimesCircle />
              )}
              <span className="font-medium">{notification.message}</span>
            </div>
          )}

          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-10 fade-in">
            <div className="mb-6 lg:mb-0">
              <h1 className="text-4xl md:text-5xl font-bold text-white glow-text mb-2">
                Attendance Dashboard
              </h1>
              <p className="text-indigo-200 text-lg">
                Track and manage student attendance records
              </p>
            </div>
            <Link
              to="/tambah"
              className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-emerald-400 to-green-500 text-white rounded-xl font-semibold hover:from-emerald-500 hover:to-green-600 transition-all duration-300 shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 ripple self-start lg:self-auto"
            >
              <FaPlus className="text-lg" />
              <span>New Record</span>
            </Link>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 mb-8">
            <StatCard
              icon={FaUsers}
              label="Total Records"
              value={stats.total}
              gradient="from-indigo-500 to-purple-600"
              delay="0.1s"
            />
            <StatCard
              icon={FaCheckCircle}
              label="Present"
              value={stats.hadir}
              gradient="from-emerald-400 to-green-500"
              delay="0.2s"
            />
            <StatCard
              icon={FaTimesCircle}
              label="Permitted"
              value={stats.izin}
              gradient="from-amber-400 to-yellow-500"
              delay="0.3s"
            />
            <StatCard
              icon={FaMedkit}
              label="Sick"
              value={stats.sakit}
              gradient="from-orange-400 to-orange-500"
              delay="0.4s"
            />
            <StatCard
              icon={FaBan}
              label="Absent"
              value={stats.alpha}
              gradient="from-red-400 to-rose-500"
              delay="0.5s"
            />
          </div>

          {/* Filters */}
          <div
            className="liquid-glass rounded-2xl p-5 mb-8 fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            <div className="flex items-center space-x-2 text-white/80 mb-4">
              <FaFilter />
              <span className="font-semibold">Filters</span>
            </div>
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1 relative">
                <FaSearch className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search by name or NIM..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white placeholder-white/50 focus:bg-white/20 focus:border-white/40 focus:outline-none transition-all"
                />
              </div>

              {/* Filter Status */}
              <div className="lg:w-48">
                <select
                  value={filterStatus}
                  onChange={(e) => setFilterStatus(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:bg-white/20 focus:border-white/40 focus:outline-none transition-all appearance-none cursor-pointer"
                >
                  <option value="" className="text-gray-800">
                    All Status
                  </option>
                  <option value="Hadir" className="text-gray-800">
                    Present
                  </option>
                  <option value="Izin" className="text-gray-800">
                    Permitted
                  </option>
                  <option value="Sakit" className="text-gray-800">
                    Sick
                  </option>
                  <option value="Alpha" className="text-gray-800">
                    Absent
                  </option>
                </select>
              </div>

              {/* Filter Date */}
              <div className="lg:w-48 relative">
                <FaCalendarAlt className="absolute left-4 top-1/2 transform -translate-y-1/2 text-white/50 pointer-events-none" />
                <input
                  type="date"
                  value={filterDate}
                  onChange={(e) => setFilterDate(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white focus:bg-white/20 focus:border-white/40 focus:outline-none transition-all"
                />
              </div>

              {/* Reset Button */}
              <button
                onClick={resetFilters}
                className="flex items-center justify-center space-x-2 px-6 py-3 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all"
              >
                <FaSync />
                <span>Reset</span>
              </button>
            </div>
          </div>

          {/* Content */}
          <div
            className="liquid-glass-white rounded-2xl overflow-hidden fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            {loading ? (
              <Loading />
            ) : error ? (
              <div className="text-center py-16">
                <div className="text-6xl mb-4">⚠️</div>
                <p className="text-red-600 font-semibold text-lg mb-4">
                  {error}
                </p>
                <button
                  onClick={fetchAbsensi}
                  className="inline-flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all"
                >
                  <FaSync />
                  <span>Retry</span>
                </button>
              </div>
            ) : (
              <AbsensiList
                data={absensi}
                onDelete={(item) =>
                  setDeleteModal({ isOpen: true, data: item })
                }
              />
            )}
          </div>
        </div>
      </div>

      {/* Delete Modal */}
      <DeleteModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal({ isOpen: false, data: null })}
        onConfirm={handleDelete}
        data={deleteModal.data}
      />
    </div>
  );
};

export default Home;
