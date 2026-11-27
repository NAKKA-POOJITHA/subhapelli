import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { PlusCircle, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useLanguage } from '../context/LanguageContext';

/**
 * Visible ONLY when the current user is authenticated as a verified Super Admin.
 * Public visitors never see this button anywhere in the DOM.
 */
export const AdminQuickAccess: React.FC = () => {
  const { isSuperAdmin } = useAdminAuth();
  const { t } = useLanguage();
  const location = useLocation();
  const navigate = useNavigate();

  if (!isSuperAdmin || location.pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      onClick={() => navigate('/admin')}
      className="fixed bottom-6 left-5 z-30 inline-flex min-h-[52px] items-center gap-2 rounded-full border-2 border-[#C6A15B] bg-[#741E32] px-5 py-3 text-sm sm:text-base font-extrabold text-[#FFF8EF] shadow-xl transition hover:bg-[#581424] cursor-pointer"
    >
      <ShieldCheck className="h-5 w-5 text-[#C6A15B]" />
      <PlusCircle className="h-5 w-5" />
      <span>{t.adminFloatingBtn}</span>
    </motion.button>
  );
};
