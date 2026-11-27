import React, { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowUp, Info, Search, Users, X } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useProfiles } from '../context/ProfilesContext';
import { ProfileCard } from '../components/ProfileCard';
import { AllProfilesIcon, VadhuvuIcon, VaruduIcon } from '../components/Decorations';
import { GenderFilter } from '../types/profile';

export const FeedPage: React.FC = () => {
  const { t } = useLanguage();
  const { profiles, isDemoMode, loading } = useProfiles();
  const [searchParams, setSearchParams] = useSearchParams();

  const paramGender = searchParams.get('gender');
  const initialGender: GenderFilter =
    paramGender === 'male' || paramGender === 'female' ? paramGender : 'all';

  const [genderFilter, setGenderFilter] = useState<GenderFilter>(initialGender);
  const [searchQuery, setSearchQuery] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const nextGender: GenderFilter =
      paramGender === 'male' || paramGender === 'female' ? paramGender : 'all';
    setGenderFilter(nextGender);
  }, [paramGender]);

  useEffect(() => {
    const onScroll = () => {
      setShowScrollTop(window.scrollY > 500);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleFilterChange = (next: GenderFilter) => {
    setGenderFilter(next);
    if (next === 'all') {
      searchParams.delete('gender');
    } else {
      searchParams.set('gender', next);
    }
    setSearchParams(searchParams, { replace: true });
  };

  const counts = useMemo(() => {
    let male = 0;
    let female = 0;
    for (const p of profiles) {
      if (p.gender === 'male') male++;
      else if (p.gender === 'female') female++;
    }
    return { all: profiles.length, male, female };
  }, [profiles]);

  const filteredProfiles = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();
    return profiles
      .filter((p) => (genderFilter === 'all' ? true : p.gender === genderFilter))
      .filter((p) => {
        if (!normalizedQuery) return true;
        return p.name.toLowerCase().includes(normalizedQuery);
      })
      .sort((a, b) => b.createdAt - a.createdAt); // Newest profiles first
  }, [profiles, genderFilter, searchQuery]);

  const filterButtons: {
    key: GenderFilter;
    label: string;
    count: number;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { key: 'all', label: t.filterAll, count: counts.all, icon: AllProfilesIcon },
    { key: 'male', label: t.filterMale, count: counts.male, icon: VaruduIcon },
    { key: 'female', label: t.filterFemale, count: counts.female, icon: VadhuvuIcon },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="min-h-[calc(100vh-68px)] bg-traditional-pattern pb-16"
    >
      {/* Top Feed Header & Sticky Controls */}
      <div className="border-b border-[#C6A15B]/30 bg-white/85 backdrop-blur-md">
        <div className="mx-auto max-w-xl px-4 py-4 space-y-3.5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-[#741E32]">{t.feedTitle}</h1>
              <p className="text-sm sm:text-base font-medium text-[#5C3A42]">{t.feedSubtitle}</p>
            </div>
            <Link
              to="/"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-[#C6A15B]/60 bg-[#FFF8EF] px-3.5 py-2.5 text-sm font-bold text-[#741E32] transition hover:bg-[#F6EAD8]"
            >
              <ArrowLeft className="h-4 w-4" />
              <span className="hidden sm:inline">{t.backToHome}</span>
            </Link>
          </div>

          {/* Gender Filters: All | Male | Female */}
          <div className="grid grid-cols-3 gap-2" role="group" aria-label="Filter profiles by gender">
            {filterButtons.map((btn) => {
              const Icon = btn.icon;
              const isActive = genderFilter === btn.key;
              return (
                <motion.button
                  key={btn.key}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => handleFilterChange(btn.key)}
                  className={`relative flex min-h-[54px] flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 rounded-2xl border-2 px-2.5 py-2 text-sm sm:text-base font-extrabold transition-colors cursor-pointer ${
                    isActive
                      ? 'border-[#741E32] bg-[#741E32] text-[#FFF8EF] shadow-md'
                      : 'border-[#C6A15B]/45 bg-[#FFF8EF] text-[#741E32] hover:bg-[#F6EAD8]'
                  }`}
                >
                  <Icon className="h-6 w-6 sm:h-7 sm:w-7 shrink-0" />
                  <span className="truncate">{btn.label}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-xs font-bold ${
                      isActive ? 'bg-[#C6A15B] text-[#2D1419]' : 'bg-white text-[#741E32]'
                    }`}
                  >
                    {btn.count}
                  </span>
                </motion.button>
              );
            })}
          </div>

          {/* Search by Name */}
          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#741E32]/70" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="min-h-[54px] w-full rounded-2xl border-2 border-[#C6A15B]/55 bg-[#FFF8EF] pl-12 pr-12 text-lg font-medium text-[#2D1419] placeholder:text-[#5C3A42]/65 outline-none transition focus:border-[#741E32] focus:bg-white"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.clearSearch}
                className="absolute right-3 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#741E32]/10 text-[#741E32] hover:bg-[#741E32]/20 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Social Media Style Vertical Feed */}
      <div className="mx-auto max-w-lg px-4 pt-5 space-y-6">
        {/* Clearly separated notice when showing development demo profiles */}
        {isDemoMode && !loading && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-start gap-3 rounded-2xl border border-[#C6A15B] bg-[#FFF8EF] p-4 text-[#741E32] shadow-sm"
          >
            <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#C6A15B]" />
            <div className="text-sm leading-relaxed">
              <p className="font-extrabold">{t.demoBannerTitle}</p>
              <p className="text-[#5C3A42]">{t.demoBannerDesc}</p>
            </div>
          </motion.div>
        )}

        {/* Loading Skeletons */}
        {loading && (
          <div className="space-y-6" aria-label={t.loadingProfiles}>
            {[1, 2].map((n) => (
              <div
                key={n}
                className="overflow-hidden rounded-3xl border border-[#C6A15B]/30 bg-white shadow-md"
              >
                <div className="aspect-[4/5] w-full animate-pulse bg-[#F6EAD8]" />
                <div className="space-y-3 p-6">
                  <div className="h-8 w-2/3 animate-pulse rounded-xl bg-[#F6EAD8]" />
                  <div className="h-24 w-full animate-pulse rounded-2xl bg-[#FFF8EF]" />
                  <div className="h-14 w-full animate-pulse rounded-2xl bg-green-100" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Vertical Profile Cards Feed */}
        {!loading && filteredProfiles.length > 0 && (
          <div className="space-y-7">
            <AnimatePresence initial={false}>
              {filteredProfiles.map((profile, idx) => (
                <ProfileCard key={profile.id} profile={profile} index={idx} />
              ))}
            </AnimatePresence>
          </div>
        )}

        {/* Empty State */}
        {!loading && filteredProfiles.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="rounded-3xl border-2 border-[#C6A15B]/45 bg-white p-8 text-center shadow-md space-y-4"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF8EF] text-[#741E32]">
              <Users className="h-8 w-8" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#741E32]">{t.noProfilesTitle}</h2>
            <p className="text-base text-[#5C3A42]">{t.noProfilesDesc}</p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                handleFilterChange('all');
              }}
              className="inline-flex min-h-[52px] items-center justify-center rounded-2xl bg-[#741E32] px-6 text-lg font-bold text-[#FFF8EF] transition hover:bg-[#581424] cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </motion.div>
        )}
      </div>

      {/* Floating Scroll to Top Button */}
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            whileTap={{ scale: 0.92 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Scroll to top"
            className="fixed bottom-6 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full border-2 border-[#C6A15B] bg-[#741E32] text-[#FFF8EF] shadow-xl transition hover:bg-[#581424] cursor-pointer"
          >
            <ArrowUp className="h-6 w-6" />
          </motion.button>
        )}
      </AnimatePresence>
    </motion.main>
  );
};
