import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Languages, LogIn, ShieldCheck, Users, Volume2, VolumeX } from 'lucide-react';
import { useAdminAuth } from '../context/AdminAuthContext';
import { useLanguage } from '../context/LanguageContext';
import { isSpeechSupported, speakText, stopSpeaking } from '../utils/tts';
import { AdminCodeModal } from './AdminCodeModal';
import { BrandLogo } from './Decorations';

export const Navbar: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { isSuperAdmin } = useAdminAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  // Secret 5-tap logo shortcut (or Ctrl+Shift+A) also jumps to /admin
  const tapCountRef = useRef(0);
  const tapTimerRef = useRef<number | null>(null);

  const isAdminRoute = location.pathname.startsWith('/admin');
  const isFeedRoute = location.pathname.startsWith('/profiles');

  useEffect(() => {
    stopSpeaking();
    setIsSpeaking(false);
  }, [location.pathname, language]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'a') {
        e.preventDefault();
        navigate('/admin');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [navigate]);

  const handleLogoClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    tapCountRef.current += 1;
    if (tapTimerRef.current) {
      window.clearTimeout(tapTimerRef.current);
    }
    if (tapCountRef.current >= 5) {
      e.preventDefault();
      tapCountRef.current = 0;
      navigate('/admin');
      return;
    }
    tapTimerRef.current = window.setTimeout(() => {
      tapCountRef.current = 0;
    }, 2500);
  };

  const handleVoiceToggle = () => {
    if (isSpeaking) {
      stopSpeaking();
      setIsSpeaking(false);
      return;
    }

    const script = isFeedRoute ? t.feedVoiceScript : t.heroVoiceScript;
    speakText(script, language, {
      onStart: () => setIsSpeaking(true),
      onEnd: () => setIsSpeaking(false),
    });
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#C6A15B]/35 bg-[#FFF8EF]/95 backdrop-blur-md shadow-sm">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-2 px-3 py-2.5 sm:px-6">
          {/* Logo & Brand Name (5 rapid taps opens /admin) */}
          <Link
            to="/"
            onClick={handleLogoClick}
            className="flex items-center gap-2.5 rounded-xl py-1 pr-2 transition-opacity hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#741E32]"
          >
            <BrandLogo className="h-10 w-10 sm:h-11 sm:w-11 shrink-0" />
            <div className="leading-tight">
              <span className="block text-lg sm:text-xl font-extrabold tracking-tight text-[#741E32]">
                {t.brandName}
              </span>
              <span className="hidden sm:block text-xs font-medium text-[#741E32]/75">
                {t.brandTagline}
              </span>
            </div>
          </Link>

          {/* Simple, clear navigation & accessibility controls */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {!isAdminRoute && (
              <nav aria-label="Primary navigation" className="hidden sm:flex items-center gap-1.5">
                <Link
                  to="/"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold transition-colors ${
                    location.pathname === '/'
                      ? 'bg-[#741E32] text-[#FFF8EF]'
                      : 'text-[#741E32] hover:bg-[#741E32]/10'
                  }`}
                >
                  <Home className="h-4 w-4" />
                  <span>{t.navHome}</span>
                </Link>
                <Link
                  to="/profiles"
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-sm font-bold transition-colors ${
                    isFeedRoute
                      ? 'bg-[#741E32] text-[#FFF8EF]'
                      : 'text-[#741E32] hover:bg-[#741E32]/10'
                  }`}
                >
                  <Users className="h-4 w-4" />
                  <span>{t.navProfiles}</span>
                </Link>
              </nav>
            )}

            {/* Back links when on /admin */}
            {isAdminRoute && (
              <nav aria-label="Admin navigation" className="flex items-center gap-1.5">
                <Link
                  to="/"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold text-[#741E32] hover:bg-[#741E32]/10"
                >
                  <Home className="h-4 w-4" />
                  <span className="hidden sm:inline">{t.navHome}</span>
                </Link>
                <Link
                  to="/profiles"
                  className="inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-bold text-[#741E32] hover:bg-[#741E32]/10"
                >
                  <Users className="h-4 w-4" />
                  <span className="hidden sm:inline">{t.navProfiles}</span>
                </Link>
              </nav>
            )}

            {/* Voice Guide Button for illiterate / elderly accessibility */}
            {!isAdminRoute && isSpeechSupported() && (
              <motion.button
                type="button"
                whileTap={{ scale: 0.94 }}
                onClick={handleVoiceToggle}
                aria-label={isSpeaking ? t.voiceGuideStop : t.voiceGuideStart}
                className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-2 sm:px-3.5 text-sm font-bold shadow-sm transition-colors cursor-pointer ${
                  isSpeaking
                    ? 'bg-[#C6A15B] text-[#2D1419] ring-2 ring-[#741E32]'
                    : 'bg-[#F6EAD8] text-[#741E32] border border-[#C6A15B]/60 hover:bg-[#EFE0C5]'
                }`}
              >
                {isSpeaking ? (
                  <VolumeX className="h-4 w-4 sm:h-5 sm:w-5 shrink-0 animate-pulse" />
                ) : (
                  <Volume2 className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                )}
                <span className="hidden sm:inline">
                  {isSpeaking ? t.voiceGuideStop : t.voiceGuideStart}
                </span>
              </motion.button>
            )}

            {/* Main Website Login Button — unlocks admin options ONLY after valid code login */}
            {!isAdminRoute &&
              (isSuperAdmin ? (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => navigate('/admin')}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#741E32] px-3 py-2 sm:px-4 text-sm font-extrabold text-[#FFF8EF] shadow-sm transition hover:bg-[#581424] cursor-pointer"
                >
                  <ShieldCheck className="h-4 w-4 text-[#C6A15B] shrink-0" />
                  <span>{t.navAdmin}</span>
                </motion.button>
              ) : (
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setLoginModalOpen(true)}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-[#C6A15B]/70 bg-[#FFF8EF] px-3 py-2 sm:px-3.5 text-sm font-bold text-[#741E32] shadow-sm transition hover:bg-[#F6EAD8] cursor-pointer"
                >
                  <LogIn className="h-4 w-4 shrink-0" />
                  <span>{t.navLogin}</span>
                </motion.button>
              ))}

            {/* Language Switcher: Telugu default <-> English */}
            <motion.button
              type="button"
              whileTap={{ scale: 0.94 }}
              onClick={toggleLanguage}
              aria-label="Switch language between Telugu and English"
              className="inline-flex items-center gap-1.5 rounded-xl border-2 border-[#741E32] bg-white px-3 py-1.5 sm:px-4 sm:py-2 text-sm font-extrabold text-[#741E32] shadow-sm transition-colors hover:bg-[#741E32] hover:text-[#FFF8EF] cursor-pointer"
            >
              <Languages className="h-4 w-4 shrink-0" />
              <span>{language === 'te' ? 'English' : 'తెలుగు'}</span>
            </motion.button>
          </div>
        </div>
      </header>

      <AdminCodeModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
        onSuccess={() => {
          setLoginModalOpen(false);
          navigate('/admin');
        }}
      />
    </>
  );
};
