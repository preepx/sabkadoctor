import React, { useState, useRef } from 'react';
import { Pencil } from 'lucide-react';
import { getUserInitials } from './ProfileBannerCard';
import CustomSelect from '../common/CustomSelect';
import PhotoCropModal from './PhotoCropModal';

export default function ProfileEditView({
  profile,
  onCancel,
  onSave,
  saving = false,
  saveError = '',
}) {
  const [formData, setFormData] = useState(profile);
  const [canEditMobile, setCanEditMobile] = useState(false);
  const [photoError, setPhotoError] = useState('');
  const [pendingPhotoBase64, setPendingPhotoBase64] = useState('');
  const [cropSourceImage, setCropSourceImage] = useState('');
  const [removePhotoRequested, setRemovePhotoRequested] = useState(false);
  const fileInputRef = useRef(null);

  const initials = getUserInitials(formData.fullName);

  // Detect changed fields for the live unsaved-changes banner
  const changedFields = [];
  if (formData.fullName.trim() !== profile.fullName.trim()) changedFields.push('full name');
  if (formData.email.trim() !== profile.email.trim()) changedFields.push('email');
  if (formData.mobileNumber.trim() !== profile.mobileNumber.trim()) changedFields.push('mobile number');
  if (String(formData.age) !== String(profile.age)) changedFields.push('age');
  if (formData.gender !== profile.gender) changedFields.push('gender');
  if ((formData.photoUrl || '') !== (profile.photoUrl || '')) changedFields.push('profile photo');

  const handlePhotoChange = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      setPhotoError('Please choose an image smaller than 5 MB.');
      e.target.value = '';
      return;
    }
    setPhotoError('');
    const reader = new FileReader();
    reader.onload = () => {
      const dataUri = String(reader.result || '');
      setCropSourceImage(dataUri);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleCropComplete = (croppedDataUrl) => {
    setFormData((prev) => ({ ...prev, photoUrl: croppedDataUrl }));
    setPendingPhotoBase64(croppedDataUrl);
    setRemovePhotoRequested(false);
    setCropSourceImage('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      fullName: formData.fullName.trim() || profile.fullName,
      email: formData.email.trim() || profile.email,
      mobileNumber: formData.mobileNumber.trim() || profile.mobileNumber,
      age: Number(formData.age) || profile.age,
      gender: formData.gender,
      ...(pendingPhotoBase64 ? { photoBase64: pendingPhotoBase64 } : {}),
      ...(removePhotoRequested ? { removePhoto: true } : {}),
    });
  };

  return (
    <div>
      {/* Top Heading */}
      <h1 className="text-[21px] sm:text-[23px] font-bold text-[#0F172A]">
        Profile details
      </h1>
      <p className="text-[13px] text-[#64748B] mt-0.5 mb-4">
        You&apos;re editing your personal information
      </p>

      {/* Blue Gradient Banner */}
      <div className="relative rounded-[16px] overflow-hidden shadow-[0_10px_30px_rgba(0,97,205,0.22)] bg-[linear-gradient(90deg,#0061CD_0%,#47B8F7_100%)]">
        <img
          src="/profile-assets/Decorative Circle.png"
          alt=""
          className="absolute right-[10%] -top-8 w-[140px] sm:w-[170px] h-auto pointer-events-none select-none opacity-85"
        />
        <img
          src="/profile-assets/Decorative Circle (1).png"
          alt=""
          className="absolute -right-6 -bottom-10 w-[135px] sm:w-[165px] h-auto pointer-events-none select-none opacity-85"
        />

        <div className="relative z-10 px-5 py-5 sm:px-7 sm:py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 min-w-0">
            <div className="w-[56px] h-[56px] sm:w-[64px] sm:h-[64px] rounded-full border-[2px] border-white/80 bg-[#0A67C7]/45 backdrop-blur-sm flex items-center justify-center text-white text-[18px] sm:text-[21px] font-semibold tracking-wide shrink-0 overflow-hidden">
              {formData.photoUrl ? (
                <img
                  src={formData.photoUrl}
                  alt={formData.fullName}
                  className="w-full h-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            <div className="min-w-0">
              <h2 className="text-[18px] sm:text-[21px] font-bold text-white tracking-tight truncate">
                {formData.fullName || 'Rahul Sharma'}
              </h2>
              <p className="text-[12px] sm:text-[13px] text-white/90 mt-0.5">
                Account created {formData.createdAtLabel || '2 Oct 2026'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="self-start sm:self-center inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white text-[#0B7CE6] text-[12.5px] font-semibold shadow-sm hover:bg-blue-50 transition-colors shrink-0"
          >
            <Pencil className="w-3.5 h-3.5" />
            <span>Editing profile</span>
          </button>
        </div>
      </div>

      {/* Main 2-Column Edit Layout */}
      <form
        onSubmit={handleSubmit}
        className="grid grid-cols-1 xl:grid-cols-12 gap-5 mt-5 items-start"
      >
        {/* Left: Personal Information Card */}
        <div className="xl:col-span-8 bg-white rounded-[16px] p-5 sm:p-6 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90">
          <h3 className="text-[17px] font-bold text-[#0F172A] mb-4">
            Personal information
          </h3>

          {/* Row 1: Full Name & Email */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.04em] text-[#475569] mb-1.5">
                FULL NAME
              </label>
              <input
                type="text"
                value={formData.fullName}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, fullName: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-[10px] bg-[#F1F5F9] border border-transparent text-[13.5px] text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#0B7CE6] transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-[0.04em] text-[#475569] mb-1.5">
                EMAIL
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, email: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-[10px] bg-[#F1F5F9] border border-transparent text-[13.5px] text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#0B7CE6] transition-all"
                required
              />
            </div>
          </div>

          {/* Row 2: Mobile Number, Age, Gender */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 mt-4">
            <div className="sm:col-span-6">
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-[11px] font-bold uppercase tracking-[0.04em] text-[#475569]">
                  MOBILE NUMBER
                </label>
                <button
                  type="button"
                  onClick={() => setCanEditMobile((prev) => !prev)}
                  className="text-[12px] font-semibold text-[#0B7CE6] hover:underline"
                >
                  {canEditMobile ? 'Done' : 'Change number'}
                </button>
              </div>
              <input
                type="text"
                value={formData.mobileNumber}
                readOnly={!canEditMobile}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, mobileNumber: e.target.value }))
                }
                className={`w-full px-3.5 py-2.5 rounded-[10px] text-[13.5px] text-[#0F172A] border transition-all focus:outline-none ${
                  canEditMobile
                    ? 'bg-white border-[#0B7CE6]'
                    : 'bg-[#F1F5F9] border-transparent text-[#334155]'
                }`}
                required
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold uppercase tracking-[0.04em] text-[#475569] mb-1.5">
                AGE
              </label>
              <input
                type="number"
                min="1"
                max="120"
                value={formData.age}
                onChange={(e) =>
                  setFormData((prev) => ({ ...prev, age: e.target.value }))
                }
                className="w-full px-3.5 py-2.5 rounded-[10px] bg-[#F1F5F9] border border-transparent text-[13.5px] text-[#0F172A] focus:outline-none focus:bg-white focus:border-[#0B7CE6] transition-all"
                required
              />
            </div>

            <div className="sm:col-span-3">
              <label className="block text-[11px] font-bold uppercase tracking-[0.04em] text-[#475569] mb-1.5">
                GENDER
              </label>
              <CustomSelect
                value={formData.gender}
                onChange={(val) =>
                  setFormData((prev) => ({ ...prev, gender: val }))
                }
                options={['Male', 'Female', 'Other']}
                triggerClassName="px-3.5 py-2.5 rounded-[10px] bg-white border-[1.5px] border-[#0B7CE6] text-[13.5px] text-[#0F172A] focus:outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>

          {/* Unsaved Changes Alert */}
          {changedFields.length > 0 && (
            <div className="mt-4 px-4 py-2.5 rounded-[10px] bg-[#FDF0E7] text-[#9A3412] text-[12.5px] font-medium flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#B45309] shrink-0" />
              <span>
                You have unsaved changes: {changedFields.join(', ')} updated
              </span>
            </div>
          )}

          {saveError && (
            <div className="mt-3 px-4 py-2.5 rounded-[10px] bg-red-50 border border-red-200 text-[#DC2626] text-[12.5px] font-medium">
              {saveError}
            </div>
          )}

          {/* Footer Note + Action Buttons */}
          <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[12px] text-[#64748B]">
              Changing your mobile number needs a code sent to the new number.
            </p>

            <div className="flex items-center gap-2.5 self-end sm:self-center shrink-0">
              <button
                type="button"
                onClick={onCancel}
                disabled={saving}
                className="px-5 py-2 rounded-full border border-slate-200 bg-white text-[#0F172A] text-[13px] font-semibold hover:bg-slate-50 transition-colors disabled:opacity-60"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={saving}
                className="px-5 py-2 rounded-full bg-gradient-to-r from-[#0B7CE6] to-[#34A4F6] text-white text-[13px] font-semibold shadow-[0_4px_14px_rgba(14,133,242,0.28)] hover:brightness-105 active:scale-[0.98] transition-all disabled:opacity-60"
              >
                {saving ? 'Saving...' : 'Save changes'}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Profile Photo + Verification Cards */}
        <div className="xl:col-span-4 space-y-4">
          {/* Profile Photo Card */}
          <div className="bg-white rounded-[16px] p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90">
            <h3 className="text-[16px] font-bold text-[#0F172A] mb-3.5">
              Profile photo
            </h3>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#0B7CE6] to-[#2BA0F6] text-white text-[16px] font-semibold flex items-center justify-center shrink-0 overflow-hidden shadow-sm">
                {formData.photoUrl ? (
                  <img
                    src={formData.photoUrl}
                    alt={formData.fullName}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  initials
                )}
              </div>

              <div>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg"
                  onChange={handlePhotoChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3.5 py-1.5 rounded-full bg-[#E6F2FE] hover:bg-[#D5EAFC] text-[#0B7CE6] text-[12px] font-semibold transition-colors"
                >
                  Upload new photo
                </button>
                <p className="text-[11.5px] text-[#64748B] mt-1.5">
                  JPG or PNG, up to 2 MB
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFormData((prev) => ({ ...prev, photoUrl: '' }));
                    setPendingPhotoBase64('');
                    setRemovePhotoRequested(true);
                  }}
                  className="text-[12px] font-semibold text-[#DC2626] hover:underline mt-0.5"
                >
                  Remove photo
                </button>
              </div>
            </div>

            {photoError && (
              <p className="mt-2.5 text-[12px] font-medium text-[#DC2626]">
                {photoError}
              </p>
            )}
          </div>

          {/* Verification Card */}
          <div className="bg-white rounded-[16px] p-5 shadow-[0_4px_20px_rgba(15,23,42,0.04)] border border-white/90">
            <h3 className="text-[16px] font-bold text-[#0F172A] mb-3.5">
              Verification
            </h3>

            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#15803D] flex items-center justify-center shrink-0">
                  <img
                    src="/profile-assets/Verification Icon.svg"
                    alt=""
                    className="w-3.5 h-3.5"
                  />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0F172A] leading-tight">
                    Mobile number
                  </p>
                  <p className="text-[12px] font-medium text-[#15803D]">
                    Verified
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-[#15803D] flex items-center justify-center shrink-0">
                  <img
                    src="/profile-assets/Verification Icon.svg"
                    alt=""
                    className="w-3.5 h-3.5"
                  />
                </div>
                <div>
                  <p className="text-[13px] font-semibold text-[#0F172A] leading-tight">
                    Email address
                  </p>
                  <p className="text-[12px] font-medium text-[#15803D]">
                    Verified
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </form>

      <PhotoCropModal
        imageSrc={cropSourceImage}
        onCancel={() => setCropSourceImage('')}
        onCropComplete={handleCropComplete}
      />
    </div>
  );
}
