import React from "react";
import { Link } from "react-router-dom";
import {
  FaEdit,
  FaTrash,
  FaCalendarAlt,
  FaPlus,
} from "react-icons/fa";

const AbsensiList = ({ data, onDelete }) => {
  const getStatusStyle = (status) => {
    const styles = {
      Hadir: { bg: "status-hadir", text: "Present" },
      Izin: { bg: "status-izin", text: "Permitted" },
      Sakit: { bg: "status-sakit", text: "Sick" },
      Alpha: { bg: "status-alpha", text: "Absent" },
    };
    return styles[status] || { bg: "bg-gray-500", text: status };
  };

  const formatDate = (dateString) => {
    const options = {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  if (!data || data.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="relative inline-block">
          <div className="w-32 h-32 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center mb-6 mx-auto">
            <span className="text-6xl">📋</span>
          </div>
          <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
            <FaPlus className="text-white text-lg" />
          </div>
        </div>
        <h3 className="text-2xl font-bold text-gray-700 mb-2">
          No Attendance Records
        </h3>
        <p className="text-gray-500 mb-8 max-w-md mx-auto">
          Start tracking attendance by adding your first record. It only takes a
          few seconds!
        </p>
        <Link
          to="/tambah"
          className="inline-flex items-center space-x-2 px-8 py-4 bg-gradient-to-r from-indigo-500 to-purple-600 text-white rounded-xl font-semibold hover:from-indigo-600 hover:to-purple-700 transition-all duration-300 shadow-lg shadow-indigo-500/30 hover:shadow-indigo-500/50 ripple"
        >
          <FaPlus />
          <span>Add First Record</span>
        </Link>
      </div>
    );
  }

  return (
    <div>
      {/* Desktop Table */}
      <div className="hidden lg:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
              <th className="px-6 py-5 text-left font-semibold rounded-tl-xl">
                #
              </th>
              <th className="px-6 py-5 text-left font-semibold">Student</th>
              <th className="px-6 py-5 text-left font-semibold">NIM</th>
              <th className="px-6 py-5 text-left font-semibold">Date</th>
              <th className="px-6 py-5 text-center font-semibold">Status</th>
              <th className="px-6 py-5 text-left font-semibold">Notes</th>
              <th className="px-6 py-5 text-center font-semibold rounded-tr-xl">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {data.map((item, index) => (
              <tr
                key={item.id}
                className="hover:bg-gradient-to-r hover:from-indigo-50 hover:to-purple-50 transition-all duration-300 group"
                style={{ animationDelay: `${index * 0.05}s` }}
              >
                <td className="px-6 py-5">
                  <span className="w-8 h-8 bg-gradient-to-r from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center text-sm font-bold text-indigo-600">
                    {index + 1}
                  </span>
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center space-x-3">
                    <div className="w-10 h-10 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-full flex items-center justify-center text-white font-bold shadow-md">
                      {item.nama.charAt(0).toUpperCase()}
                    </div>
                    <span className="font-semibold text-gray-800">
                      {item.nama}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-5">
                  <span className="px-3 py-1 bg-gray-100 rounded-lg text-gray-600 font-mono text-sm">
                    {item.nim}
                  </span>
                </td>
                <td className="px-6 py-5 text-gray-600">
                  {formatDate(item.tanggal)}
                </td>
                <td className="px-6 py-5 text-center">
                  <span
                    className={`inline-flex px-4 py-2 rounded-full text-sm font-semibold text-white ${
                      getStatusStyle(item.status).bg
                    }`}
                  >
                    {getStatusStyle(item.status).text}
                  </span>
                </td>
                <td className="px-6 py-5 text-gray-500 max-w-xs truncate">
                  {item.keterangan || "-"}
                </td>
                <td className="px-6 py-5">
                  <div className="flex items-center justify-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Link
                      to={`/edit/${item.id}`}
                      className="p-3 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-500 text-white hover:from-blue-500 hover:to-indigo-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                      title="Edit"
                    >
                      <FaEdit size={16} />
                    </Link>
                    <button
                      onClick={() => onDelete(item)}
                      className="p-3 rounded-xl bg-gradient-to-r from-red-400 to-rose-500 text-white hover:from-red-500 hover:to-rose-600 transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105"
                      title="Delete"
                    >
                      <FaTrash size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile/Tablet Cards */}
      <div className="lg:hidden space-y-4 p-4">
        {data.map((item, index) => (
          <div
            key={item.id}
            className="liquid-glass-white rounded-2xl p-5 hover-lift fade-in"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Card Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-r from-indigo-400 to-purple-500 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                  {item.nama.charAt(0).toUpperCase()}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 text-lg">
                    {item.nama}
                  </h3>
                  <p className="text-sm text-gray-500 font-mono">{item.nim}</p>
                </div>
              </div>
              <span
                className={`px-4 py-2 rounded-full text-sm font-semibold text-white ${
                  getStatusStyle(item.status).bg
                }`}
              >
                {getStatusStyle(item.status).text}
              </span>
            </div>

            {/* Card Details */}
            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 text-gray-600">
                <FaCalendarAlt className="text-indigo-400" />
                <span className="text-sm">{formatDate(item.tanggal)}</span>
              </div>
              {item.keterangan && (
                <p className="text-sm text-gray-500 bg-gray-50 rounded-lg p-3">
                  📝 {item.keterangan}
                </p>
              )}
            </div>

            {/* Card Actions */}
            <div className="flex items-center space-x-3 pt-4 border-t border-gray-100">
              <Link
                to={`/edit/${item.id}`}
                className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r from-blue-400 to-indigo-500 text-white font-semibold hover:from-blue-500 hover:to-indigo-600 transition-all shadow-md"
              >
                <FaEdit />
                <span>Edit</span>
              </Link>
              <button
                onClick={() => onDelete(item)}
                className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl bg-gradient-to-r from-red-400 to-rose-500 text-white font-semibold hover:from-red-500 hover:to-rose-600 transition-all shadow-md"
              >
                <FaTrash />
                <span>Delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AbsensiList;
