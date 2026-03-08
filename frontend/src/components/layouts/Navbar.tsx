import { useEffect, useState, type ReactNode } from "react";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import SideMenu from "./SideMenu";
import { useTranslation } from "react-i18next";
import LanguageSelector from "../LanguageSelector";
import useCurrentLanguage from "../../hooks/useCurrentLanguage";

const Navbar = ({ activeMenu }: { activeMenu: string }): ReactNode => {
  const { t } = useTranslation();
  const lang = useCurrentLanguage();
  const [openSideMenu, setOpenSideMenu] = useState<boolean>(false);

  useEffect(() => {
    if (openSideMenu) {
      document.body.style.overflowY = "hidden";
    } else {
      document.body.style.overflowY = "";
    }
  }, [openSideMenu]);

  return (
    <div className="flex items-center justify-between bg-white border border-b border-gray-200/50 backdrop-blur-[2px] py-4 px-7 sticky top-0 z-30">
      <div className="flex gap-5">
        <button
          className="block lg:hidden text-black"
          onClick={() => setOpenSideMenu(!openSideMenu)}
        >
          {openSideMenu ? (
            <HiOutlineX className="text-2xl cursor-pointer" />
          ) : (
            <HiOutlineMenu className="text-2xl cursor-pointer" />
          )}
        </button>

        <h2 className="text-lg font-medium text-black">
          {t("expense-tracker")}
        </h2>

        {/* {openSideMenu && ( */}
        <div
          className={`lg:hidden fixed top-[66.5px] ${
            lang === "ar" ? "right-0" : "left-0"
          } -ml4 bg-white ${
            openSideMenu
              ? lang === "ar"
                ? "translate-x-[calc(0%+1px)]"
                : "translate-x-[calc(0%-1px)]"
              : lang === "ar"
              ? "-translate-x-[calc(-100%-1px)]"
              : "-translate-x-[calc(100%+1px)]"
          } transition-all duration-[0.5s]`}
        >
          <SideMenu activeMenu={activeMenu} />
        </div>
        {/* )} */}
      </div>
      <LanguageSelector />
      {/* <select
        defaultValue={lang}
        className={`fixed ${
          lang === "ar" ? "left-0 ml-4" : "right-0 mr-4"
        } card-btn outline-none`}
        onChange={(e) => {
          changeLanguage(e.target.value);
          setLang(e.target.value);
        }}
      >
        {LANGUAGES.map(({ code, label }) => (
          <option key={code} value={code}>
            {label}
          </option>
        ))}
      </select> */}
    </div>
  );
};

export default Navbar;
