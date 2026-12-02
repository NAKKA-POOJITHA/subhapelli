export type Language = 'te' | 'en';

export interface TranslationSchema {
  brandName: string;
  brandTagline: string;
  navHome: string;
  navProfiles: string;
  navLogin: string;
  navAdmin: string;
  voiceGuideStart: string;
  voiceGuideStop: string;
  voiceCardRead: string;
  heroHeading: string;
  heroSubtitle: string;
  heroTrustBadge: string;
  btnAllProfiles: string;
  btnAllProfilesSub: string;
  btnMaleProfiles: string;
  btnMaleProfilesSub: string;
  btnFemaleProfiles: string;
  btnFemaleProfilesSub: string;
  heroVoiceScript: string;
  feedVoiceScript: string;
  feedTitle: string;
  feedSubtitle: string;
  filterAll: string;
  filterMale: string;
  filterFemale: string;
  searchPlaceholder: string;
  clearSearch: string;
  labelAge: string;
  yearsSuffix: string;
  labelCaste: string;
  labelContact: string;
  btnCallNow: string;
  noProfilesTitle: string;
  noProfilesDesc: string;
  resetFilters: string;
  loadingProfiles: string;
  demoBannerTitle: string;
  demoBannerDesc: string;
  demoBadge: string;
  profilesCountLabel: string;
  backToHome: string;
  adminLoginTitle: string;
  adminLoginSubtitle: string;
  adminCodeLabel: string;
  adminCodePlaceholder: string;
  adminRememberHint: string;
  adminLoginBtn: string;
  adminLoggingIn: string;
  adminInvalidCode: string;
  adminUnauthorized: string;
  adminFirebaseMissingTitle: string;
  adminFirebaseMissingDesc: string;
  adminFloatingBtn: string;
  adminDashboardTitle: string;
  adminDashboardSubtitle: string;
  adminLogout: string;
  statTotal: string;
  statMale: string;
  statFemale: string;
  btnAddProfile: string;
  adminSearchPlaceholder: string;
  btnEdit: string;
  btnDelete: string;
  modalAddTitle: string;
  modalEditTitle: string;
  fieldGender: string;
  genderMale: string;
  genderFemale: string;
  fieldPhoto: string;
  uploadPhotoBtn: string;
  changePhotoBtn: string;
  photoHint: string;
  fieldName: string;
  fieldNamePlaceholder: string;
  fieldAge: string;
  fieldAgePlaceholder: string;
  fieldCaste: string;
  fieldCastePlaceholder: string;
  fieldContact: string;
  fieldContactPlaceholder: string;
  btnSaveProfile: string;
  savingProfile: string;
  btnCancel: string;
  deleteConfirmTitle: string;
  deleteConfirmDesc: string;
  btnConfirmDelete: string;
  deletingProfile: string;
  validationPhotoRequired: string;
  validationNameRequired: string;
  validationAgeInvalid: string;
  validationCasteRequired: string;
  validationPhoneInvalid: string;
  toastSaved: string;
  toastUpdated: string;
  toastDeleted: string;
  toastError: string;
  adminEmptyTitle: string;
  adminEmptyDesc: string;
}

export const translations: Record<Language, TranslationSchema> = {
  te: {
    brandName: 'శుభ పెళ్లి',
    brandTagline: 'సంప్రదాయ వివాహ వేదిక',
    navHome: 'హోమ్',
    navProfiles: 'ప్రొఫైల్స్',
    navLogin: 'లాగిన్',
    navAdmin: 'అడ్మిన్',
    voiceGuideStart: 'వినండి',
    voiceGuideStop: 'ఆపండి',
    voiceCardRead: 'వివరాలు వినండి',
    heroHeading: 'మీ జీవిత భాగస్వామిని కనుగొనండి',
    heroSubtitle: 'ఒక అందమైన కొత్త ప్రయాణం ఇక్కడి నుంచే ప్రారంభమవుతుంది',
    heroTrustBadge: 'రిజిస్ట్రేషన్ లేదు • లాగిన్ అవసరం లేదు • నేరుగా ఫోన్ చేయండి',
    btnAllProfiles: 'అన్ని ప్రొఫైల్స్',
    btnAllProfilesSub: 'వరుడు మరియు వధువు ప్రొఫైల్స్ చూడండి',
    btnMaleProfiles: 'వరుడు ప్రొఫైల్స్',
    btnMaleProfilesSub: 'అబ్బాయిల ప్రొఫైల్స్ చూడండి',
    btnFemaleProfiles: 'వధువు ప్రొఫైల్స్',
    btnFemaleProfilesSub: 'అమ్మాయిల ప్రొఫైల్స్ చూడండి',
    heroVoiceScript:
      'నమస్కారం. శుభ పెళ్లి వివాహ వేదికకు స్వాగతం. ఇక్కడ ఎటువంటి రిజిస్ట్రేషన్ లేకుండా వరుడు మరియు వధువు ప్రొఫైల్స్ చూడవచ్చు. అన్ని ప్రొఫైల్స్ కోసం మొదటి బటన్, అబ్బాయిల కోసం వరుడు బటన్, అమ్మాయిల కోసం వధువు బటన్ నొక్కండి.',
    feedVoiceScript:
      'ప్రొఫైల్స్ చూడటానికి పైకి క్రిందికి స్క్రోల్ చేయండి. నచ్చిన ప్రొఫైల్‌తో మాట్లాడటానికి ఆకుపచ్చ రంగులో ఉన్న ఇప్పుడే కాల్ చేయండి బటన్ నొక్కండి.',
    feedTitle: 'వివాహ ప్రొఫైల్స్',
    feedSubtitle: 'కొత్త ప్రొఫైల్స్ ముందుగా కనిపిస్తాయి • నేరుగా ఫోన్ చేసి మాట్లాడండి',
    filterAll: 'అన్నీ',
    filterMale: 'వరుడు (అబ్బాయి)',
    filterFemale: 'వధువు (అమ్మాయి)',
    searchPlaceholder: 'పేరు ద్వారా వెతకండి...',
    clearSearch: 'క్లియర్',
    labelAge: 'వయస్సు',
    yearsSuffix: 'సంవత్సరాలు',
    labelCaste: 'కులం',
    labelContact: 'ఫోన్ నంబర్',
    btnCallNow: 'ఇప్పుడే కాల్ చేయండి',
    noProfilesTitle: 'ప్రొఫైల్స్ ఏవీ కనుగొనబడలేదు',
    noProfilesDesc: 'దయచేసి వేరే పేరు లేదా ఫిల్టర్ మార్చి ప్రయత్నించండి.',
    resetFilters: 'అన్ని ప్రొఫైల్స్ చూపించు',
    loadingProfiles: 'ప్రొఫైల్స్ లోడ్ అవుతున్నాయి...',
    demoBannerTitle: 'నమూనా ప్రొఫైల్స్ (Demo Data)',
    demoBannerDesc:
      'ఇవి కేవలం ప్రారంభ ప్రదర్శన కోసం ఉంచిన నమూనా ప్రొఫైల్స్. అడ్మిన్ అసలు ప్రొఫైల్స్ జతచేసిన తర్వాత అవి ఇక్కడ కనిపిస్తాయి.',
    demoBadge: 'నమూనా',
    profilesCountLabel: 'ప్రొఫైల్స్',
    backToHome: 'హోమ్‌కు వెళ్ళండి',
    adminLoginTitle: 'సూపర్ అడ్మిన్ లాగిన్',
    adminLoginSubtitle: 'వివాహ ప్రొఫైల్స్ నిర్వహించడానికి అడ్మిన్ కోడ్ నమోదు చేయండి',
    adminCodeLabel: 'అడ్మిన్ కోడ్',
    adminCodePlaceholder: 'కోడ్ నమోదు చేయండి',
    adminRememberHint: 'ఒకసారి లాగిన్ అయితే, మీరు లాగ్ అవుట్ చేసే వరకు అలాగే ఉంటారు.',
    adminLoginBtn: 'లాగిన్ అవ్వండి',
    adminLoggingIn: 'లాగిన్ అవుతోంది...',
    adminInvalidCode: 'తప్పు కోడ్. దయచేసి సరైన అడ్మిన్ కోడ్ నమోదు చేయండి.',
    adminUnauthorized: 'మీ ఖాతాకు సూపర్ అడ్మిన్ అనుమతి లేదు.',
    adminFirebaseMissingTitle: 'Supabase సెటప్ అవసరం',
    adminFirebaseMissingDesc:
      'సూపర్ అడ్మిన్ లాగిన్, రియల్-టైమ్ ప్రొఫైల్స్ మరియు ఫోటో అప్‌లోడ్స్ పనిచేయడానికి .env.local లో మీ Supabase URL మరియు Anon Key జతచేయండి.',
    adminFloatingBtn: 'అడ్మిన్ • ప్రొఫైల్ జతచేయండి',
    adminDashboardTitle: 'సూపర్ అడ్మిన్ డాష్‌బోర్డ్',
    adminDashboardSubtitle: 'అన్ని వివాహ ప్రొఫైల్స్‌ను సులభంగా జతచేయండి, మార్చండి లేదా తొలగించండి',
    adminLogout: 'లాగ్ అవుట్',
    statTotal: 'మొత్తం ప్రొఫైల్స్',
    statMale: 'వరుడు ప్రొఫైల్స్',
    statFemale: 'వధువు ప్రొఫైల్స్',
    btnAddProfile: 'కొత్త ప్రొఫైల్ జతచేయండి',
    adminSearchPlaceholder: 'పేరు, కులం లేదా నంబర్‌తో వెతకండి...',
    btnEdit: 'మార్చండి',
    btnDelete: 'తొలగించండి',
    modalAddTitle: 'కొత్త ప్రొఫైల్ జతచేయండి',
    modalEditTitle: 'ప్రొఫైల్ వివరాలు మార్చండి',
    fieldGender: 'లింగం ఎంచుకోండి',
    genderMale: 'వరుడు (Male)',
    genderFemale: 'వధువు (Female)',
    fieldPhoto: 'ఫోటో అప్‌లోడ్ చేయండి',
    uploadPhotoBtn: 'ఫోటో ఎంచుకోండి',
    changePhotoBtn: 'ఫోటో మార్చండి',
    photoHint: 'స్పష్టమైన ముఖం కనిపించే ఫోటో (గరిష్టం 5MB)',
    fieldName: 'పూర్తి పేరు',
    fieldNamePlaceholder: 'ఉదా: సాయి కిరణ్ / లక్ష్మీ ప్రసన్న',
    fieldAge: 'వయస్సు',
    fieldAgePlaceholder: 'ఉదా: 26',
    fieldCaste: 'కులం',
    fieldCastePlaceholder: 'ఉదా: కమ్మ / రెడ్డి / కాపు / బ్రాహ్మణ',
    fieldContact: 'ఫోన్ నంబర్',
    fieldContactPlaceholder: 'ఉదా: 9876543210',
    btnSaveProfile: 'ప్రొఫైల్ సేవ్ చేయండి',
    savingProfile: 'సేవ్ అవుతోంది...',
    btnCancel: 'రద్దు చేయండి',
    deleteConfirmTitle: 'ప్రొఫైల్ తొలగించాలా?',
    deleteConfirmDesc: 'ఈ ప్రొఫైల్ శాశ్వతంగా తొలగించబడుతుంది. దీన్ని వెనక్కి తీసుకురాలేరు.',
    btnConfirmDelete: 'అవును, తొలగించండి',
    deletingProfile: 'తొలగిస్తోంది...',
    validationPhotoRequired: 'దయచేసి ఫోటోను అప్‌లోడ్ చేయండి.',
    validationNameRequired: 'దయచేసి పేరు నమోదు చేయండి (కనీసం 2 అక్షరాలు).',
    validationAgeInvalid: 'దయచేసి సరైన వయస్సు (18 నుండి 99 మధ్య) నమోదు చేయండి.',
    validationCasteRequired: 'దయచేసి కులం నమోదు చేయండి.',
    validationPhoneInvalid: 'దయచేసి సరైన ఫోన్ నంబర్ నమోదు చేయండి.',
    toastSaved: 'కొత్త ప్రొఫైల్ విజయవంతంగా సేవ్ చేయబడింది!',
    toastUpdated: 'ప్రొఫైల్ వివరాలు అప్‌డేట్ చేయబడ్డాయి!',
    toastDeleted: 'ప్రొఫైల్ తొలగించబడింది.',
    toastError: 'లోపం జరిగింది. దయచేసి మళ్ళీ ప్రయత్నించండి.',
    adminEmptyTitle: 'ఇంకా అసలు ప్రొఫైల్స్ జతచేయలేదు',
    adminEmptyDesc: 'మొదటి ప్రొఫైల్ జతచేయడానికి పైన ఉన్న "కొత్త ప్రొఫైల్ జతచేయండి" బటన్ నొక్కండి.',
  },
  en: {
    brandName: 'Shubha Pelli',
    brandTagline: 'Traditional Indian Matrimony',
    navHome: 'Home',
    navProfiles: 'Profiles',
    navLogin: 'Login',
    navAdmin: 'Admin',
    voiceGuideStart: 'Voice Guide',
    voiceGuideStop: 'Stop Voice',
    voiceCardRead: 'Listen Details',
    heroHeading: 'Find Your Perfect Life Partner',
    heroSubtitle: 'A Beautiful Beginning Starts Here',
    heroTrustBadge: 'No Registration • No Login Needed • Call Directly',
    btnAllProfiles: 'All Profiles',
    btnAllProfilesSub: 'Browse all bride & groom profiles',
    btnMaleProfiles: 'Male Profiles',
    btnMaleProfilesSub: 'Browse eligible groom profiles',
    btnFemaleProfiles: 'Female Profiles',
    btnFemaleProfilesSub: 'Browse eligible bride profiles',
    heroVoiceScript:
      'Welcome to Shubha Pelli Matrimony. You can browse all marriage profiles here without any registration or login. Tap All Profiles to see everyone, Male Profiles for grooms, or Female Profiles for brides.',
    feedVoiceScript:
      'Scroll down to view marriage profiles. Tap the green Call Now button on any profile to call directly from your phone.',
    feedTitle: 'Marriage Profiles',
    feedSubtitle: 'Newest profiles shown first • Tap Call Now to connect directly',
    filterAll: 'All',
    filterMale: 'Male',
    filterFemale: 'Female',
    searchPlaceholder: 'Search by name...',
    clearSearch: 'Clear',
    labelAge: 'Age',
    yearsSuffix: 'Years',
    labelCaste: 'Caste',
    labelContact: 'Contact Number',
    btnCallNow: 'CALL NOW',
    noProfilesTitle: 'No Profiles Found',
    noProfilesDesc: 'Try clearing the search or switching the gender filter.',
    resetFilters: 'Show All Profiles',
    loadingProfiles: 'Loading profiles...',
    demoBannerTitle: 'Sample Demo Profiles',
    demoBannerDesc:
      'Showing clearly separated initial sample profiles for preview. Real profiles added by the Super Admin will automatically replace or appear cleanly here.',
    demoBadge: 'Sample Demo',
    profilesCountLabel: 'Profiles',
    backToHome: 'Back to Home',
    adminLoginTitle: 'Super Admin Login',
    adminLoginSubtitle: 'Enter your single admin code to add, edit, or delete profiles',
    adminCodeLabel: 'Admin Code',
    adminCodePlaceholder: 'Enter code',
    adminRememberHint: 'You will stay logged in always until you tap Logout.',
    adminLoginBtn: 'Unlock Admin Dashboard',
    adminLoggingIn: 'Verifying...',
    adminInvalidCode: 'Incorrect admin code. Please try again.',
    adminUnauthorized: 'This account does not have Super Admin permissions.',
    adminFirebaseMissingTitle: 'Supabase Configuration Needed',
    adminFirebaseMissingDesc:
      'Add your Supabase Project URL and Anon Key to .env.local and run supabase/schema.sql in your Supabase SQL Editor to enable Super Admin login, realtime profiles, and photo uploads.',
    adminFloatingBtn: 'Admin • Add Profile',
    adminDashboardTitle: 'Super Admin Dashboard',
    adminDashboardSubtitle: 'Easily add, edit, and manage all matrimony profiles',
    adminLogout: 'Logout',
    statTotal: 'Total Profiles',
    statMale: 'Male Profiles',
    statFemale: 'Female Profiles',
    btnAddProfile: 'Add Profile',
    adminSearchPlaceholder: 'Search by name, caste, or phone...',
    btnEdit: 'Edit',
    btnDelete: 'Delete',
    modalAddTitle: 'Add New Profile',
    modalEditTitle: 'Edit Profile',
    fieldGender: 'Select Gender',
    genderMale: 'Male',
    genderFemale: 'Female',
    fieldPhoto: 'Upload Photo',
    uploadPhotoBtn: 'Choose Photo',
    changePhotoBtn: 'Replace Photo',
    photoHint: 'Clear portrait photo (max 5MB)',
    fieldName: 'Full Name',
    fieldNamePlaceholder: 'e.g. Sai Kiran / Lakshmi Prasanna',
    fieldAge: 'Age',
    fieldAgePlaceholder: 'e.g. 26',
    fieldCaste: 'Caste',
    fieldCastePlaceholder: 'e.g. Kamma / Reddy / Kapu / Brahmin',
    fieldContact: 'Contact Number',
    fieldContactPlaceholder: 'e.g. 9876543210',
    btnSaveProfile: 'SAVE PROFILE',
    savingProfile: 'Saving Profile...',
    btnCancel: 'Cancel',
    deleteConfirmTitle: 'Delete This Profile?',
    deleteConfirmDesc: 'This profile will be permanently removed from the website.',
    btnConfirmDelete: 'Yes, Delete',
    deletingProfile: 'Deleting...',
    validationPhotoRequired: 'Please upload a profile photo.',
    validationNameRequired: 'Please enter a valid name (at least 2 characters).',
    validationAgeInvalid: 'Please enter a valid age between 18 and 99.',
    validationCasteRequired: 'Please enter the caste.',
    validationPhoneInvalid: 'Please enter a valid contact phone number.',
    toastSaved: 'Profile saved and published live!',
    toastUpdated: 'Profile updated successfully!',
    toastDeleted: 'Profile deleted successfully.',
    toastError: 'Something went wrong. Please try again.',
    adminEmptyTitle: 'No Real Profiles Added Yet',
    adminEmptyDesc: 'Click the big "Add Profile" button above to publish your first real matrimony profile.',
  },
};
