import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Lock, ShieldCheck, X } from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import { useLanguage } from '../context/LanguageContext';
import { AdminCodeForm } from './AdminCodeForm';

interface AdminCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const AdminCodeModal: React.FC<AdminCodeModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const { t } = useLanguage();

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.93, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.93, y: 16 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md rounded-3xl border-2 border-[#C6A15B]/70 bg-white p-6 sm:p-8 shadow-2xl space-y-5"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close login modal"
              className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF8EF] text-[#741E32] transition hover:bg-[#741E32] hover:text-white cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            {isSupabaseConfigured ? (
              <>
                <div className="text-center space-y-2 pt-1">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#741E32] text-[#C6A15B] shadow-md">
                    <Lock className="h-7 w-7" />
                  </div>
                  <h2 className="text-2xl font-extrabold text-[#741E32]">
                    {t.adminLoginTitle}
                  </h2>
                  <p className="text-sm text-[#5C3A42]">{t.adminLoginSubtitle}</p>
                </div>

                <AdminCodeForm inputId="modal-admin-code" onSuccess={onSuccess} />
              </>
            ) : (
              <div className="space-y-3 pt-2 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#741E32] text-[#C6A15B]">
                  <ShieldCheck className="h-7 w-7" />
                </div>
                <h2 className="text-xl font-extrabold text-[#741E32]">
                  {t.adminFirebaseMissingTitle}
                </h2>
                <p className="text-sm text-[#5C3A42]">{t.adminFirebaseMissingDesc}</p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
