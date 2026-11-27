import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Phone, Sparkles, User } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { Profile } from '../types/profile';

interface ProfileCardProps {
  profile: Profile;
  index?: number;
}

export const ProfileCard: React.FC<ProfileCardProps> = ({ profile, index = 0 }) => {
  const { t } = useLanguage();
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgError, setImgError] = useState(false);

  const sanitizedPhone = profile.contactNumber.replace(/[^\d+]/g, '');
  const telHref = `tel:${sanitizedPhone}`;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.2), ease: 'easeOut' }}
      whileHover={{ y: -3 }}
      className="overflow-hidden rounded-3xl border border-[#C6A15B]/45 bg-white shadow-[0_10px_35px_rgba(116,30,50,0.09)] transition-shadow hover:shadow-[0_16px_45px_rgba(116,30,50,0.15)]"
    >
      {/* 1. Large Profile Photograph (no distortion) */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F6EAD8]">
        {!imgLoaded && !imgError && (
          <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-[#F6EAD8] via-[#FFF8EF] to-[#EFE0C5]" />
        )}

        {!imgError && profile.photoUrl ? (
          <img
            src={profile.photoUrl}
            alt={profile.name}
            loading="lazy"
            onLoad={() => setImgLoaded(true)}
            onError={() => setImgError(true)}
            className={`h-full w-full object-cover object-top transition-opacity duration-500 ${
              imgLoaded ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center bg-[#F6EAD8] text-[#741E32]/60">
            <User className="h-24 w-24 stroke-[1.4]" />
          </div>
        )}
      </div>

      {/* Strictly ONLY: Name, Age, Caste, Contact Number + Green CALL NOW Button */}
      <div className="space-y-4 p-5 sm:p-6">
        {/* 2. Name */}
        <h2 className="text-2xl sm:text-[26px] font-extrabold leading-snug text-[#741E32]">
          {profile.name}
        </h2>

        {/* 3. Age, 4. Caste, 5. Contact Number */}
        <div className="space-y-2.5 rounded-2xl border border-[#C6A15B]/30 bg-[#FFF8EF]/70 p-4">
          <div className="flex items-center gap-3 text-lg sm:text-xl">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#741E32]/10 text-[#741E32]">
              <Calendar className="h-5 w-5" />
            </span>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-semibold text-[#5C3A42]">{t.labelAge}:</span>
              <span className="font-extrabold text-[#2D1419]">
                {profile.age} {t.yearsSuffix}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-lg sm:text-xl">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#C6A15B]/20 text-[#741E32]">
              <Sparkles className="h-5 w-5" />
            </span>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-semibold text-[#5C3A42]">{t.labelCaste}:</span>
              <span className="font-extrabold text-[#2D1419]">{profile.caste}</span>
            </div>
          </div>

          <div className="flex items-center gap-3 text-lg sm:text-xl">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#15803D]/12 text-[#15803D]">
              <Phone className="h-5 w-5" />
            </span>
            <div className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-semibold text-[#5C3A42]">{t.labelContact}:</span>
              <span className="font-extrabold tracking-wide text-[#2D1419]" dir="ltr">
                {profile.contactNumber}
              </span>
            </div>
          </div>
        </div>

        {/* Prominent Green CALL NOW Button */}
        <motion.a
          href={telHref}
          whileHover={{ scale: 1.015 }}
          whileTap={{ scale: 0.97 }}
          className="flex min-h-[60px] w-full items-center justify-center gap-3 rounded-2xl bg-[#15803D] px-6 py-4 text-xl font-extrabold text-white shadow-lg shadow-green-900/20 transition-colors hover:bg-[#166534] focus:outline-none focus-visible:ring-4 focus-visible:ring-green-600/40"
        >
          <Phone className="h-6 w-6 fill-current" />
          <span>{t.btnCallNow}</span>
        </motion.a>
      </div>
    </motion.article>
  );
};
