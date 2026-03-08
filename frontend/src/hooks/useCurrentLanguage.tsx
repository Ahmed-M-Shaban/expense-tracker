import { useTranslation } from "react-i18next";
import { useEffect, useState } from "react";

const useCurrentLanguage = () => {
  const { i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language);

  useEffect(() => {
    const onLanguageChanged = (lng: string) => {
      setLang(lng);
    };

    i18n.on("languageChanged", onLanguageChanged);

    return () => {
      i18n.off("languageChanged", onLanguageChanged);
    };
  }, [i18n]);

  return lang;
};

export default useCurrentLanguage;
