import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import {
  AllProfilesIcon,
  BrandLogo,
  FloatingGoldParticles,
  GoldDivider,
  MandalaWatermark,
  VadhuvuIcon,
  VaruduIcon,
} from '../components/Decorations';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const navigate = useNavigate();

  const navOptions = [
    {
      key: 'all',
      title: t.btnAllProfiles,
      subtitle: t.btnAllProfilesSub,
      icon: AllProfilesIcon,
      to: '/profiles?gender=all',
      cardStyle:
        'bg-gradient-to-br from-[#741E32] to-[#581424] text-[#FFF8EF] border-[#C6A15B] shadow-[0_14px_34px_rgba(116,30,50,0.32)]',
      iconBox: 'bg-[#C6A15B] text-[#2D1419]',
      iconSize: 'h-12 w-12',
      subText: 'text-[#FFF8EF]/85',
    },
    {
      key: 'male',
      title: t.btnMaleProfiles,
      subtitle: t.btnMaleProfilesSub,
      icon: VaruduIcon,
      to: '/profiles?gender=male',
      cardStyle:
        'bg-white text-[#741E32] border-2 border-[#C6A15B]/70 shadow-[0_12px_30px_rgba(116,30,50,0.12)] hover:border-[#741E32]',
      iconBox: 'bg-[#741E32]/10 text-[#741E32]',
      iconSize: 'h-12 w-12',
      subText: 'text-[#5C3A42]',
    },
    {
      key: 'female',
      title: t.btnFemaleProfiles,
      subtitle: t.btnFemaleProfilesSub,
      icon: VadhuvuIcon,
      to: '/profiles?gender=female',
      cardStyle:
        'bg-white text-[#741E32] border-2 border-[#C6A15B]/70 shadow-[0_12px_30px_rgba(116,30,50,0.12)] hover:border-[#741E32]',
      iconBox: 'bg-[#C6A15B]/25 text-[#741E32]',
      iconSize: 'h-12 w-12',
      subText: 'text-[#5C3A42]',
    },
  ];

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.35 }}
      className="min-h-[calc(100vh-68px)] bg-traditional-pattern"
    >
      {/* Hero Section with Indian Wedding Theme */}
      <section className="relative overflow-hidden bg-[#3D0D18] text-[#FFF8EF]">
        {/* Background wedding mandap photo */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-45 scale-105"
          style={{ backgroundImage: "url('/images/hero-wedding.jpg')" }}
          aria-hidden="true"
        />

        {/* Rich traditional gradient overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-[#2D0912]/80 via-[#741E32]/75 to-[#FFF8EF]"
          aria-hidden="true"
        />

        {/* Subtle animated mandala & floating gold particles */}
        <div className="pointer-events-none absolute -right-24 -top-24 opacity-25" aria-hidden="true">
          <MandalaWatermark className="h-96 w-96" />
        </div>
        <div className="pointer-events-none absolute -left-24 top-12 opacity-20" aria-hidden="true">
          <MandalaWatermark className="h-72 w-72" />
        </div>
        <FloatingGoldParticles />

        <div className="relative mx-auto max-w-4xl px-4 pb-16 pt-10 sm:px-6 sm:pb-20 sm:pt-14 text-center">
          {/* Logo & Brand Name Pill */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="mx-auto mb-5 inline-flex items-center gap-3 rounded-full border border-[#C6A15B]/60 bg-[#2D0912]/65 px-5 py-2 backdrop-blur-md shadow-lg"
          >
            <BrandLogo className="h-9 w-9" />
            <span className="text-lg sm:text-xl font-extrabold tracking-wide text-[#FFF8EF]">
              {t.brandName}
            </span>
          </motion.div>

          {/* Main Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto max-w-3xl font-display text-3xl sm:text-5xl md:text-[54px] font-bold leading-tight text-white drop-shadow-md"
          >
            {t.heroHeading}
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.2 }}
            className="mx-auto mt-4 max-w-2xl text-lg sm:text-2xl font-medium text-[#FFF8EF]/95 drop-shadow"
          >
            {t.heroSubtitle}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.25 }}
            className="mt-5"
          >
            <GoldDivider />
          </motion.div>
        </div>
      </section>

      {/* Three Large Accessible Navigation Options */}
      <section className="relative z-10 mx-auto -mt-8 max-w-4xl px-4 pb-16 sm:px-6">
        <div className="grid grid-cols-1 gap-4 sm:gap-6 md:grid-cols-3">
          {navOptions.map((option, idx) => {
            const Icon = option.icon;
            return (
              <motion.button
                key={option.key}
                type="button"
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, delay: 0.32 + idx * 0.1 }}
                whileHover={{ y: -5, scale: 1.015 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => navigate(option.to)}
                className={`group flex min-h-[156px] w-full flex-col justify-between rounded-3xl border p-6 text-left transition-all cursor-pointer ${option.cardStyle}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <span
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl shadow-sm transition-transform group-hover:scale-105 ${option.iconBox}`}
                  >
                    <Icon className={'iconSize' in option && option.iconSize ? option.iconSize : 'h-8 w-8'} />
                  </span>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-black/5 transition-transform group-hover:translate-x-1">
                    <ArrowRight className="h-5 w-5" />
                  </span>
                </div>

                <div className="mt-5">
                  <h2 className="text-2xl font-extrabold leading-snug">{option.title}</h2>
                  <p className={`mt-1 text-sm sm:text-base font-medium ${option.subText}`}>
                    {option.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </section>
    </motion.main>
  );
};
