import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";
import HttpApi from "i18next-http-backend";

i18n
  .use(HttpApi)
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    fallbackLng: "ar",
    interpolation: { escapeValue: false },
    backend: {
      loadPath: "/locales/{{lng}}/translation.json",
    },
  });

export default i18n;

// import i18n from "i18next";
// import { initReactI18next } from "react-i18next";
// import LanguageDetector from "i18next-browser-languagedetector";

// i18n
//   .use(LanguageDetector) // auto-detect browser language
//   .use(initReactI18next)
//   .init({
//     resources: {
//       en: {
//         translation: {
//           welcome: "Welcome",
//           logout: "Logout",
//         },
//       },
//       ar: {
//         translation: {
//           welcome: "أهلاً وسهلاً",
//           logout: "تسجيل الخروج",
//         },
//       },
//     },
//     fallbackLng: "en",
//     interpolation: {
//       escapeValue: false,
//     },
//   });

// export default i18n;
