import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertTriangle, Loader2, Trash2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Profile } from '../types/profile';

interface DeleteConfirmModalProps {
  profile: Profile | null;
  deleting: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const DeleteConfirmModal: React.FC<DeleteConfirmModalProps> = ({
  profile,
  deleting,
  onCancel,
  onConfirm,
}) => {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {profile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={() => !deleting && onCancel()}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl border-2 border-red-200 bg-white p-6 shadow-2xl text-center space-y-5"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-red-100 text-red-700">
              <AlertTriangle className="h-9 w-9" />
            </div>

            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-[#2D1419]">{t.deleteConfirmTitle}</h3>
              <p className="text-base text-[#5C3A42]">{t.deleteConfirmDesc}</p>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#C6A15B]/35 bg-[#FFF8EF] p-3 text-left">
              <img
                src={profile.photoUrl}
                alt={profile.name}
                className="h-14 w-14 shrink-0 rounded-xl object-cover object-top"
              />
              <div className="min-w-0">
                <p className="truncate text-lg font-bold text-[#741E32]">{profile.name}</p>
                <p className="text-sm text-[#5C3A42]">
                  {profile.age} {t.yearsSuffix} • {profile.caste}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                disabled={deleting}
                onClick={onCancel}
                className="min-h-[52px] rounded-2xl border-2 border-[#C6A15B]/50 bg-white px-4 text-lg font-bold text-[#741E32] transition hover:bg-[#FFF8EF] cursor-pointer"
              >
                {t.btnCancel}
              </button>
              <button
                type="button"
                disabled={deleting}
                onClick={onConfirm}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 text-lg font-extrabold text-white shadow-md transition hover:bg-red-700 disabled:opacity-70 cursor-pointer"
              >
                {deleting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>{t.deletingProfile}</span>
                  </>
                ) : (
                  <>
                    <Trash2 className="h-5 w-5" />
                    <span>{t.btnConfirmDelete}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
