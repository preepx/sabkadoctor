import React, { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function EditProfileModal({ isOpen, profile, onClose, onSave }) {
  const [formData, setFormData] = useState(profile);

  useEffect(() => {
    setFormData(profile);
  }, [profile, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      ...formData,
      fullName: formData.fullName.trim() || profile.fullName,
      email: formData.email.trim() || profile.email,
      mobileNumber: formData.mobileNumber.trim() || profile.mobileNumber,
      age: Number(formData.age) || profile.age,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm font-inter"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-profile-title"
    >
      <div className="w-full max-w-[460px] bg-white rounded-[20px] shadow-2xl border border-slate-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-100">
          <h2 id="edit-profile-title" className="text-[17px] font-bold text-[#0F172A]">
            Edit Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div>
            <label className="block text-[12.5px] font-semibold text-[#334155] mb-1">
              Full Name
            </label>
            <input
              type="text"
              value={formData.fullName}
              onChange={(e) => setFormData((prev) => ({ ...prev, fullName: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-slate-200 text-[13.5px] text-[#0F172A] focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div>
              <label className="block text-[12.5px] font-semibold text-[#334155] mb-1">
                Age
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={formData.age}
                onChange={(e) => setFormData((prev) => ({ ...prev, age: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-[10px] border border-slate-200 text-[13.5px] text-[#0F172A] focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-blue-100"
                required
              />
            </div>

            <div>
              <label className="block text-[12.5px] font-semibold text-[#334155] mb-1">
                Gender
              </label>
              <select
                value={formData.gender}
                onChange={(e) => setFormData((prev) => ({ ...prev, gender: e.target.value }))}
                className="w-full px-3.5 py-2.5 rounded-[10px] border border-slate-200 text-[13.5px] text-[#0F172A] bg-white focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-blue-100"
              >
                <option value="Male">Male</option>
                <option value="Female">Female</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold text-[#334155] mb-1">
              Mobile Number
            </label>
            <input
              type="text"
              value={formData.mobileNumber}
              onChange={(e) => setFormData((prev) => ({ ...prev, mobileNumber: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-slate-200 text-[13.5px] text-[#0F172A] focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <div>
            <label className="block text-[12.5px] font-semibold text-[#334155] mb-1">
              Email Address
            </label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
              className="w-full px-3.5 py-2.5 rounded-[10px] border border-slate-200 text-[13.5px] text-[#0F172A] focus:outline-none focus:border-[#0B7CE6] focus:ring-2 focus:ring-blue-100"
              required
            />
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-full border border-slate-200 text-[13px] font-semibold text-slate-600 hover:bg-slate-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-full bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white text-[13px] font-semibold shadow-md hover:brightness-105 transition-all"
            >
              Save changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
