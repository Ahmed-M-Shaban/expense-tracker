import { useEffect, useState } from "react";
import i18n from "../i18n";
import { LANGUAGES } from "../utils/helper";
import useCurrentLanguage from "../hooks/useCurrentLanguage";

const LanguageSelector = () => {
  const prevLang = useCurrentLanguage();
  const [lang, setLang] = useState<string>(prevLang || "ar");

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
    document.documentElement.lang = lng;
    document.dir = lng === "ar" ? "rtl" : "ltr";
  };

  useEffect(() => {
    changeLanguage(prevLang || "ar");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <select
      name="language"
      defaultValue={lang}
      className="card-btn outline-none"
      onChange={(e) => {
        const selectedLang = e.target.value;
        changeLanguage(selectedLang);
        setLang(selectedLang);
      }}
    >
      {LANGUAGES.map(({ code, label }) => (
        <option key={code} value={code}>
          {label}
        </option>
      ))}
    </select>
  );
};

export default LanguageSelector;
