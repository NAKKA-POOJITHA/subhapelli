import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AlertCircle,
  CheckCircle2,
  Edit3,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  LogOut,
  Phone,
  PlusCircle,
  Search,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react';
import { isSupabaseConfigured } from '../lib/supabase';
import { createProfile, deleteProfile, updateProfile } from '../services/profileService';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useLanguage } from '../context/LanguageContext';
import { useProfiles } from '../context/ProfilesContext';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { ProfileFormModal } from '../components/ProfileFormModal';
import { DeleteConfirmModal } from '../components/DeleteConfirmModal';
import { AllProfilesIcon, VadhuvuIcon, VaruduIcon } from '../components/Decorations';
import { GenderFilter, Profile, ProfileFormInput } from '../types/profile';

export const AdminPage: React.FC = () => {
  const { t } = useLanguage();
  const { realProfiles, loading: profilesLoading, refreshProfiles } = useProfiles();
  const { adminUser, isSuperAdmin, authChecking, signInAdmin, signOutAdmin } = useAdminAuth();

  // Login form state
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginLoading, setLoginLoading] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);

  // Dashboard UI state
  const [searchQuery, setSearchQuery] = useState('');
  const [genderFilter, setGenderFilter] = useState<GenderFilter>('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editingProfile, setEditingProfile] = useState<Profile | null>(null);
  const [deletingTarget, setDeletingTarget] = useState<Profile | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [toast, setToast] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const showToast = (type: 'success' | 'error', text: string) => {
    setToast({ type, text });
    setTimeout(() => {
      setToast((prev) => (prev?.text === text ? null : prev));
    }, 4000);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setLoginLoading(true);
    try {
      await signInAdmin(email, password);
    } catch (err) {
      const msg = err instanceof Error ? err.message : t.toastError;
      setLoginError(msg === 'UNAUTHORIZED_ADMIN' ? t.adminUnauthorized : msg);
    } finally {
      setLoginLoading(false);
    }
  };

  const handleLogout = async () => {
    await signOutAdmin();
    setEmail('');
    setPassword('');
  };

  const handleSaveProfile = async (
    input: ProfileFormInput,
    photoFile: File | null,
    onProgress: (pct: number) => void
  ) => {
    if (editingProfile) {
      await updateProfile(
        editingProfile.id,
        input,
        photoFile,
        editingProfile.photoUrl,
        onProgress
      );
      await refreshProfiles();
      showToast('success', t.toastUpdated);
    } else {
      if (!photoFile) throw new Error(t.validationPhotoRequired);
      await createProfile(input, photoFile, onProgress);
      await refreshProfiles();
      showToast('success', t.toastSaved);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingTarget) return;
    setDeleting(true);
    try {
      await deleteProfile(deletingTarget.id, deletingTarget.photoUrl);
      await refreshProfiles();
      setDeletingTarget(null);
      showToast('success', t.toastDeleted);
    } catch (err) {
      showToast('error', err instanceof Error ? err.message : t.toastError);
    } finally {
      setDeleting(false);
    }
  };

  const stats = useMemo(() => {
    const male = realProfiles.filter((p) => p.gender === 'male').length;
    const female = realProfiles.filter((p) => p.gender === 'female').length;
    return {
      total: realProfiles.length,
      male,
      female,
    };
  }, [realProfiles]);

  const filteredAdminProfiles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return realProfiles
      .filter((p) => (genderFilter === 'all' ? true : p.gender === genderFilter))
      .filter((p) => {
        if (!q) return true;
        return (
          p.name.toLowerCase().includes(q) ||
          p.caste.toLowerCase().includes(q) ||
          p.contactNumber.toLowerCase().includes(q)
        );
      })
      .sort((a, b) => b.createdAt - a.createdAt);
  }, [realProfiles, genderFilter, searchQuery]);

  // 1. Supabase Not Configured Notice
  if (!isSupabaseConfigured) {
    return (
      <main className="min-h-[calc(100vh-68px)] bg-traditional-pattern px-4 py-12">
        <div className="mx-auto max-w-xl rounded-3xl border-2 border-[#C6A15B] bg-white p-7 sm:p-9 shadow-xl space-y-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#741E32] text-[#C6A15B]">
            <ShieldCheck className="h-9 w-9" />
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#741E32]">
            {t.adminFirebaseMissingTitle}
          </h1>
          <p className="text-base sm:text-lg leading-relaxed text-[#5C3A42]">
            {t.adminFirebaseMissingDesc}
          </p>
          <div className="rounded-2xl bg-[#FFF8EF] border border-[#C6A15B]/45 p-4 text-sm font-mono text-[#2D1419] space-y-1 overflow-x-auto">
            <p>VITE_SUPABASE_URL=https://your-project.supabase.co</p>
            <p>VITE_SUPABASE_ANON_KEY=your-anon-key</p>
          </div>
        </div>
      </main>
    );
  }

  // 2. Auth Checking Loader
  if (authChecking) {
    return (
      <main className="flex min-h-[calc(100vh-68px)] items-center justify-center bg-traditional-pattern">
        <Loader2 className="h-12 w-12 animate-spin text-[#741E32]" />
      </main>
    );
  }

  // 3. Super Admin Login Gate
  if (!adminUser || !isSuperAdmin) {
    return (
      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex min-h-[calc(100vh-68px)] items-center justify-center bg-traditional-pattern px-4 py-10"
      >
        <div className="w-full max-w-md rounded-3xl border-2 border-[#C6A15B]/60 bg-white p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="text-center space-y-2">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#741E32] text-[#C6A15B] shadow-md">
              <Lock className="h-8 w-8" />
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#741E32]">
              {t.adminLoginTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#5C3A42]">{t.adminLoginSubtitle}</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label htmlFor="admin-email" className="mb-1.5 block text-base font-bold text-[#2D1419]">
                {t.adminEmailLabel}
              </label>
              <input
                id="admin-email"
                type="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="min-h-[54px] w-full rounded-2xl border-2 border-[#C6A15B]/50 bg-[#FFF8EF] px-4 text-lg outline-none transition focus:border-[#741E32] focus:bg-white"
              />
            </div>

            <div>
              <label htmlFor="admin-password" className="mb-1.5 block text-base font-bold text-[#2D1419]">
                {t.adminPasswordLabel}
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="min-h-[54px] w-full rounded-2xl border-2 border-[#C6A15B]/50 bg-[#FFF8EF] pl-4 pr-12 text-lg outline-none transition focus:border-[#741E32] focus:bg-white"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label="Toggle password visibility"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-lg p-1.5 text-[#741E32] hover:bg-[#741E32]/10 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="flex items-start gap-2 rounded-2xl border border-red-300 bg-red-50 p-3.5 text-sm font-bold text-red-800">
                <AlertCircle className="h-5 w-5 shrink-0" />
                <span>{loginError}</span>
              </div>
            )}

            <motion.button
              type="submit"
              disabled={loginLoading}
              whileTap={{ scale: 0.98 }}
              className="flex min-h-[58px] w-full items-center justify-center gap-2.5 rounded-2xl bg-[#741E32] px-6 text-xl font-extrabold text-[#FFF8EF] shadow-lg transition hover:bg-[#581424] disabled:opacity-70 cursor-pointer"
            >
              {loginLoading ? (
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
        </div>
      </motion.main>
    );
  }

  // 4. Super Admin Dashboard
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-[calc(100vh-68px)] bg-traditional-pattern pb-16"
    >
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed right-4 top-20 z-50 flex items-center gap-2.5 rounded-2xl px-5 py-3.5 text-base font-extrabold text-white shadow-xl ${
              toast.type === 'success' ? 'bg-[#15803D]' : 'bg-red-600'
            }`}
          >
            <CheckCircle2 className="h-5 w-5 shrink-0" />
            <span>{toast.text}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 space-y-7">
        {/* Dashboard Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-3xl border border-[#C6A15B]/45 bg-white p-5 sm:p-6 shadow-md">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#741E32]/10 px-3 py-1 text-xs font-extrabold text-[#741E32]">
              <ShieldCheck className="h-4 w-4" />
              <span>{adminUser.email}</span>
            </div>
            <h1 className="mt-2 text-2xl sm:text-3xl font-extrabold text-[#741E32]">
              {t.adminDashboardTitle}
            </h1>
            <p className="text-sm sm:text-base text-[#5C3A42]">{t.adminDashboardSubtitle}</p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                setEditingProfile(null);
                setFormOpen(true);
              }}
              className="flex min-h-[56px] flex-1 sm:flex-none items-center justify-center gap-2.5 rounded-2xl bg-[#15803D] px-6 text-lg font-extrabold text-white shadow-lg transition hover:bg-[#166534] cursor-pointer"
            >
              <PlusCircle className="h-6 w-6" />
              <span>{t.btnAddProfile}</span>
            </motion.button>

            <motion.button
              type="button"
              whileTap={{ scale: 0.96 }}
              onClick={handleLogout}
              className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border-2 border-[#741E32] bg-white px-5 text-base font-extrabold text-[#741E32] transition hover:bg-[#741E32] hover:text-white cursor-pointer"
            >
              <LogOut className="h-5 w-5" />
              <span>{t.adminLogout}</span>
            </motion.button>
          </div>
        </div>

        {/* Animated Stat Counters */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="flex items-center justify-between rounded-3xl bg-gradient-to-br from-[#741E32] to-[#581424] p-6 text-[#FFF8EF] shadow-lg"
          >
            <div>
              <p className="text-base font-bold text-[#FFF8EF]/85">{t.statTotal}</p>
              <AnimatedCounter value={stats.total} className="mt-1 block text-4xl font-extrabold" />
            </div>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#C6A15B] text-[#2D1419]">
              <AllProfilesIcon className="h-12 w-12" />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className="flex items-center justify-between rounded-3xl border-2 border-blue-200 bg-white p-6 text-[#2D1419] shadow-md"
          >
            <div>
              <p className="text-base font-bold text-[#5C3A42]">{t.statMale}</p>
              <AnimatedCounter
                value={stats.male}
                className="mt-1 block text-4xl font-extrabold text-blue-700"
              />
            </div>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <VaruduIcon className="h-12 w-12" />
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.18 }}
            className="flex items-center justify-between rounded-3xl border-2 border-rose-200 bg-white p-6 text-[#2D1419] shadow-md"
          >
            <div>
              <p className="text-base font-bold text-[#5C3A42]">{t.statFemale}</p>
              <AnimatedCounter
                value={stats.female}
                className="mt-1 block text-4xl font-extrabold text-[#741E32]"
              />
            </div>
            <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-[#741E32]">
              <VadhuvuIcon className="h-12 w-12" />
            </span>
          </motion.div>
        </div>

        {/* Search & Filter Bar */}
        <div className="flex flex-col md:flex-row gap-3 rounded-3xl border border-[#C6A15B]/40 bg-white p-4 shadow-sm">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#741E32]/70" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.adminSearchPlaceholder}
              className="min-h-[52px] w-full rounded-2xl border-2 border-[#C6A15B]/45 bg-[#FFF8EF] pl-12 pr-4 text-base font-medium outline-none focus:border-[#741E32] focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-2">
            {(['all', 'male', 'female'] as GenderFilter[]).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setGenderFilter(key)}
                className={`min-h-[52px] rounded-2xl px-4 text-base font-extrabold transition cursor-pointer ${
                  genderFilter === key
                    ? 'bg-[#741E32] text-[#FFF8EF]'
                    : 'bg-[#FFF8EF] text-[#741E32] hover:bg-[#F6EAD8]'
                }`}
              >
                {key === 'all' ? t.filterAll : key === 'male' ? t.filterMale : t.filterFemale}
              </button>
            ))}
          </div>
        </div>

        {/* Profiles Management Grid */}
        {profilesLoading ? (
          <div className="flex justify-center py-14">
            <Loader2 className="h-10 w-10 animate-spin text-[#741E32]" />
          </div>
        ) : filteredAdminProfiles.length === 0 ? (
          <div className="rounded-3xl border-2 border-dashed border-[#C6A15B] bg-white p-10 text-center space-y-3">
            <Users className="mx-auto h-14 w-14 text-[#741E32]/50" />
            <h2 className="text-2xl font-extrabold text-[#741E32]">{t.adminEmptyTitle}</h2>
            <p className="mx-auto max-w-md text-base text-[#5C3A42]">{t.adminEmptyDesc}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {filteredAdminProfiles.map((profile) => (
                <motion.div
                  layout
                  key={profile.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  className="overflow-hidden rounded-3xl border border-[#C6A15B]/45 bg-white shadow-md flex flex-col"
                >
                  <div className="relative aspect-[4/3] w-full bg-[#F6EAD8]">
                    <img
                      src={profile.photoUrl}
                      alt={profile.name}
                      className="h-full w-full object-cover object-top"
                    />
                    <span
                      className={`absolute left-3 top-3 rounded-full px-3.5 py-1 text-xs font-extrabold text-white shadow ${
                        profile.gender === 'male' ? 'bg-blue-700' : 'bg-[#741E32]'
                      }`}
                    >
                      {profile.gender === 'male' ? t.genderMale : t.genderFemale}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
                    <div className="space-y-1.5">
                      <h3 className="text-xl font-extrabold text-[#741E32]">{profile.name}</h3>
                      <p className="text-base font-semibold text-[#2D1419]">
                        {t.labelAge}: {profile.age} {t.yearsSuffix}
                      </p>
                      <p className="text-base font-semibold text-[#5C3A42]">
                        {t.labelCaste}: {profile.caste}
                      </p>
                      <p className="inline-flex items-center gap-1.5 text-base font-bold text-[#15803D]">
                        <Phone className="h-4 w-4" />
                        <span dir="ltr">{profile.contactNumber}</span>
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-3 pt-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProfile(profile);
                          setFormOpen(true);
                        }}
                        className="flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-amber-500 px-4 text-base font-extrabold text-white shadow transition hover:bg-amber-600 cursor-pointer"
                      >
                        <Edit3 className="h-5 w-5" />
                        <span>{t.btnEdit}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => setDeletingTarget(profile)}
                        className="flex min-h-[50px] items-center justify-center gap-2 rounded-2xl bg-red-600 px-4 text-base font-extrabold text-white shadow transition hover:bg-red-700 cursor-pointer"
                      >
                        <Trash2 className="h-5 w-5" />
                        <span>{t.btnDelete}</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Add / Edit Profile Modal */}
      <ProfileFormModal
        isOpen={formOpen}
        editingProfile={editingProfile}
        onClose={() => {
          setFormOpen(false);
          setEditingProfile(null);
        }}
        onSubmit={handleSaveProfile}
      />

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        profile={deletingTarget}
        deleting={deleting}
        onCancel={() => setDeletingTarget(null)}
        onConfirm={handleConfirmDelete}
      />
    </motion.main>
  );
};
