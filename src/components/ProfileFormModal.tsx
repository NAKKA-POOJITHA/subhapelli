import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Camera, CheckCircle2, Loader2, Upload, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Gender, Profile, ProfileFormInput } from '../types/profile';
import { VadhuvuIcon, VaruduIcon } from './Decorations';

interface ProfileFormModalProps {
  isOpen: boolean;
  editingProfile: Profile | null;
  onClose: () => void;
  onSubmit: (
    input: ProfileFormInput,
    photoFile: File | null,
    onProgress: (pct: number) => void
  ) => Promise<void>;
}

export const ProfileFormModal: React.FC<ProfileFormModalProps> = ({
  isOpen,
  editingProfile,
  onClose,
  onSubmit,
}) => {
  const { t } = useLanguage();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [gender, setGender] = useState<Gender>('female');
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [caste, setCaste] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [photoFile, setPhotoFile] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    if (editingProfile) {
      setGender(editingProfile.gender);
      setName(editingProfile.name);
      setAge(String(editingProfile.age));
      setCaste(editingProfile.caste);
      setContactNumber(editingProfile.contactNumber);
      setPhotoPreview(editingProfile.photoUrl);
      setPhotoFile(null);
    } else {
      setGender('female');
      setName('');
      setAge('');
      setCaste('');
      setContactNumber('');
      setPhotoPreview('');
      setPhotoFile(null);
    }
    setError(null);
    setSaving(false);
    setProgress(0);
  }, [isOpen, editingProfile]);

  useEffect(() => {
    return () => {
      if (photoPreview && photoPreview.startsWith('blob:')) {
        URL.revokeObjectURL(photoPreview);
      }
    };
  }, [photoPreview]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError(t.validationPhotoRequired);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError(t.photoHint);
      return;
    }

    if (photoPreview && photoPreview.startsWith('blob:')) {
      URL.revokeObjectURL(photoPreview);
    }
    setPhotoFile(file);
    setPhotoPreview(URL.createObjectURL(file));
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!editingProfile && !photoFile) {
      setError(t.validationPhotoRequired);
      return;
    }
    if (editingProfile && !photoPreview && !photoFile) {
      setError(t.validationPhotoRequired);
      return;
    }
    if (name.trim().length < 2) {
      setError(t.validationNameRequired);
      return;
    }
    const parsedAge = Number(age);
    if (!Number.isInteger(parsedAge) || parsedAge < 18 || parsedAge > 99) {
      setError(t.validationAgeInvalid);
      return;
    }
    if (caste.trim().length < 2) {
      setError(t.validationCasteRequired);
      return;
    }
    const digitsOnly = contactNumber.replace(/\D/g, '');
    if (digitsOnly.length < 7 || digitsOnly.length > 15) {
      setError(t.validationPhoneInvalid);
      return;
    }

    try {
      setSaving(true);
      await onSubmit(
        {
          gender,
          name: name.trim(),
          age: parsedAge,
          caste: caste.trim(),
          contactNumber: contactNumber.trim(),
        },
        photoFile,
        setProgress
      );
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : t.toastError);
    } finally {
      setSaving(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-5 backdrop-blur-sm"
          onClick={() => !saving && onClose()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border-2 border-[#C6A15B]/50 bg-[#FFF8EF] p-5 sm:p-7 shadow-2xl"
          >
            {/* Header */}
            <div className="mb-5 flex items-center justify-between border-b border-[#C6A15B]/30 pb-4">
              <h2 className="text-2xl font-extrabold text-[#741E32]">
                {editingProfile ? t.modalEditTitle : t.modalAddTitle}
              </h2>
              <button
                type="button"
                disabled={saving}
                onClick={onClose}
                aria-label="Close modal"
                className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-[#741E32] shadow-sm transition hover:bg-[#741E32] hover:text-white cursor-pointer"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Gender Selection */}
              <div>
                <label className="mb-2 block text-base font-bold text-[#2D1419]">
                  {t.fieldGender}
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setGender('male')}
                    className={`flex min-h-[64px] items-center justify-center gap-2.5 rounded-2xl border-2 px-4 py-3 text-lg font-extrabold transition cursor-pointer ${
                      gender === 'male'
                        ? 'border-[#741E32] bg-[#741E32] text-white shadow-md'
                        : 'border-[#C6A15B]/45 bg-white text-[#741E32] hover:bg-[#F6EAD8]'
                    }`}
                  >
                    <VaruduIcon className="h-8 w-8 shrink-0" />
                    <span>{t.genderMale}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setGender('female')}
                    className={`flex min-h-[64px] items-center justify-center gap-2.5 rounded-2xl border-2 px-4 py-3 text-lg font-extrabold transition cursor-pointer ${
                      gender === 'female'
                        ? 'border-[#741E32] bg-[#741E32] text-white shadow-md'
                        : 'border-[#C6A15B]/45 bg-white text-[#741E32] hover:bg-[#F6EAD8]'
                    }`}
                  >
                    <VadhuvuIcon className="h-8 w-8 shrink-0" />
                    <span>{t.genderFemale}</span>
                  </button>
                </div>
              </div>

              {/* Photo Upload */}
              <div>
                <label className="mb-2 block text-base font-bold text-[#2D1419]">
                  {t.fieldPhoto}
                </label>
                <div className="flex flex-col sm:flex-row items-center gap-4 rounded-2xl border-2 border-dashed border-[#C6A15B] bg-white p-4">
                  <div className="h-32 w-28 shrink-0 overflow-hidden rounded-2xl border border-[#C6A15B]/40 bg-[#F6EAD8] flex items-center justify-center">
                    {photoPreview ? (
                      <img
                        src={photoPreview}
                        alt="Preview"
                        className="h-full w-full object-cover object-top"
                      />
                    ) : (
                      <Camera className="h-10 w-10 text-[#741E32]/45" />
                    )}
                  </div>

                  <div className="flex-1 text-center sm:text-left space-y-2">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[52px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#C6A15B] px-5 py-3 text-base font-extrabold text-[#2D1419] shadow-sm transition hover:bg-[#b58e47] cursor-pointer"
                    >
                      <Upload className="h-5 w-5" />
                      <span>{photoPreview ? t.changePhotoBtn : t.uploadPhotoBtn}</span>
                    </button>
                    <p className="text-sm text-[#5C3A42]">{t.photoHint}</p>
                  </div>
                </div>
              </div>

              {/* Name */}
              <div>
                <label htmlFor="profile-name" className="mb-1.5 block text-base font-bold text-[#2D1419]">
                  {t.fieldName}
                </label>
                <input
                  id="profile-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.fieldNamePlaceholder}
                  className="min-h-[54px] w-full rounded-2xl border-2 border-[#C6A15B]/45 bg-white px-4 text-lg font-medium text-[#2D1419] outline-none transition focus:border-[#741E32]"
                />
              </div>

              {/* Age & Caste */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="profile-age" className="mb-1.5 block text-base font-bold text-[#2D1419]">
                    {t.fieldAge}
                  </label>
                  <input
                    id="profile-age"
                    type="number"
                    min={18}
                    max={99}
                    required
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder={t.fieldAgePlaceholder}
                    className="min-h-[54px] w-full rounded-2xl border-2 border-[#C6A15B]/45 bg-white px-4 text-lg font-medium text-[#2D1419] outline-none transition focus:border-[#741E32]"
                  />
                </div>

                <div>
                  <label htmlFor="profile-caste" className="mb-1.5 block text-base font-bold text-[#2D1419]">
                    {t.fieldCaste}
                  </label>
                  <input
                    id="profile-caste"
                    type="text"
                    required
                    value={caste}
                    onChange={(e) => setCaste(e.target.value)}
                    placeholder={t.fieldCastePlaceholder}
                    className="min-h-[54px] w-full rounded-2xl border-2 border-[#C6A15B]/45 bg-white px-4 text-lg font-medium text-[#2D1419] outline-none transition focus:border-[#741E32]"
                  />
                </div>
              </div>

              {/* Contact Number */}
              <div>
                <label htmlFor="profile-contact" className="mb-1.5 block text-base font-bold text-[#2D1419]">
                  {t.fieldContact}
                </label>
                <input
                  id="profile-contact"
                  type="tel"
                  required
                  value={contactNumber}
                  onChange={(e) => setContactNumber(e.target.value)}
                  placeholder={t.fieldContactPlaceholder}
                  className="min-h-[54px] w-full rounded-2xl border-2 border-[#C6A15B]/45 bg-white px-4 text-lg font-medium text-[#2D1419] outline-none transition focus:border-[#741E32]"
                />
              </div>

              {/* Error banner */}
              {error && (
                <div className="rounded-2xl border border-red-300 bg-red-50 px-4 py-3 text-base font-semibold text-red-800">
                  {error}
                </div>
              )}

              {/* Upload progress */}
              {saving && progress > 0 && progress < 100 && (
                <div className="space-y-1">
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-[#F6EAD8]">
                    <div
                      className="h-full bg-[#15803D] transition-all duration-200"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex flex-col-reverse sm:flex-row gap-3 pt-2">
                <button
                  type="button"
                  disabled={saving}
                  onClick={onClose}
                  className="min-h-[56px] flex-1 rounded-2xl border-2 border-[#C6A15B]/60 bg-white px-5 text-lg font-bold text-[#741E32] transition hover:bg-[#F6EAD8] cursor-pointer"
                >
                  {t.btnCancel}
                </button>

                <motion.button
                  type="submit"
                  disabled={saving}
                  whileTap={{ scale: 0.98 }}
                  className="flex min-h-[56px] flex-[2] items-center justify-center gap-2.5 rounded-2xl bg-[#15803D] px-6 text-xl font-extrabold text-white shadow-lg transition hover:bg-[#166534] disabled:opacity-70 cursor-pointer"
                >
                  {saving ? (
                    <>
                      <Loader2 className="h-6 w-6 animate-spin" />
                      <span>{t.savingProfile}</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="h-6 w-6" />
                      <span>{t.btnSaveProfile}</span>
                    </>
                  )}
                </motion.button>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
