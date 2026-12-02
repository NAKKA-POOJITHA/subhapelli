import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, Eye, EyeOff, Loader2, ShieldCheck } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useLanguage } from '../context/LanguageContext';

interface AdminCodeFormProps {
  onSuccess?: () => void;
  inputId?: string;
}

export const AdminCodeForm: React.FC<AdminCodeFormProps> = ({
  onSuccess,
  inputId = 'admin-code',
}) => {
  const { t } = useLanguage();
  const { signInWithCode } = useAdminAuth();

  const [accessCode, setAccessCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    try {
      await signInWithCode(accessCode);
      setAccessCode('');
      onSuccess?.();
    } catch (err) {
      const msg = err instanceof Error ? err.message : t.toastError;
      if (msg === 'INVALID_CODE') {
        setError(t.adminInvalidCode);
      } else if (msg === 'UNAUTHORIZED_ADMIN') {
        setError(t.adminUnauthorized);
      } else {
        setError(msg);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor={inputId} className="mb-1.5 block text-base font-bold text-[#2D1419]">
          {t.adminCodeLabel}
        </label>
        <div className="relative">
          <input
            id={inputId}
            type={showCode ? 'text' : 'password'}
            inputMode="numeric"
            required
            autoFocus
            autoComplete="one-time-code"
            value={accessCode}
            onChange={(e) => setAccessCode(e.target.value)}
            placeholder={t.adminCodePlaceholder}
            className="min-h-[60px] w-full rounded-2xl border-2 border-[#C6A15B]/55 bg-[#FFF8EF] pl-4 pr-12 text-center text-2xl font-extrabold tracking-[0.35em] text-[#741E32] outline-none transition focus:border-[#741E32] focus:bg-white"
          />
          <button
            type="button"
            onClick={() => setShowCode((prev) => !prev)}
            aria-label="Toggle code visibility"
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#741E32] hover:bg-[#741E32]/10 cursor-pointer"
          >
            {showCode ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
          </button>
        </div>
        <p className="mt-2 text-center text-xs font-medium text-[#5C3A42]">
          {t.adminRememberHint}
        </p>
      </div>

      {error && (
        <div className="flex items-start gap-2 rounded-2xl border border-red-300 bg-red-50 p-3.5 text-sm font-bold text-red-800">
          <AlertCircle className="h-5 w-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <motion.button
        type="submit"
        disabled={loading}
        whileTap={{ scale: 0.98 }}
        className="flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#741E32] px-6 text-xl font-extrabold text-[#FFF8EF] shadow-lg transition hover:bg-[#581424] disabled:opacity-70 cursor-pointer"
      >
        {loading ? (
          <>
            <Loader2 className="h-6 w-6 animate-spin" />
            <span>{t.adminLoggingIn}</span>
          </>
        ) : (
          <>
            <ShieldCheck className="h-6 w-6 text-[#C6A15B]" />
            <span>{t.adminLoginBtn}</span>
          </>
        )}
      </motion.button>
    </form>
  );
};
