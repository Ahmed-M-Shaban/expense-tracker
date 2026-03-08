import { type ReactNode } from "react";
import { useNavigate } from "react-router-dom";
import { useSendLogoutMutation } from "../../features/auth/authApiSlice";
import useAuth from "../../hooks/useAuth";
import { SIDE_MENU_DATA } from "../../utils/data";
import CharAvatar from "../CharAvatar";
import { LuLogOut } from "react-icons/lu";
import { useTranslation } from "react-i18next";

const SideMenu = ({ activeMenu }: { activeMenu: string }): ReactNode => {
  const { t } = useTranslation();
  const userData = useAuth();

  const navigate = useNavigate();
  const [logout, { isLoading }] = useSendLogoutMutation();

  const handleClick = async (route: string) => {
    if (route === "logout") {
      await handleLogout();
      return;
    } else {
      navigate(route);
    }
  };

  const handleLogout = async () => {
    await logout().unwrap();
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex flex-col gap-4 w-64 h-[calc(100vh-66.5px)] bg-white border-r border-gray-200/50 p-5 sticky top-[66.5px] z-20">
      {/* Username and Profile image */}
      <div className="flex flex-col items-center justify-center gap-3 my-3">
        {userData?.profileImage ? (
          <img
            src={userData?.profileImage || ""}
            alt="Profile Image"
            className="w-20 h-20 bg-slate-400 rounded-full object-cover"
          />
        ) : (
          <CharAvatar
            fullName={userData?.fullName}
            width="w-20"
            height="h-20"
            style="text-xl"
          />
        )}

        <h5 className="text-gray-950 font-medium leading-6">
          {userData?.fullName || ""}
        </h5>
      </div>

      <div className="h-full overflow-y-scroll">
        {SIDE_MENU_DATA.map((item) => (
          <button
            key={`menu_${item.id}`}
            className={`w-full flex items-center gap-4 text-[15px] ${
              activeMenu === item.label
                ? "text-white bg-primary"
                : "hover:bg-primary/50 hover:text-white transition-all"
            } py-3 px-6 rounded-lg mb-3 ${
              isLoading ? "cursor-not-allowed" : "cursor-pointer"
            }`}
            onClick={() => handleClick(item.path)}
          >
            <item.icon className="text-xl" />
            {t(item.label)}
          </button>
        ))}
      </div>

      <button
        className={`w-full flex items-center gap-4 text-[15px] bg-primary text-white hover:bg-primary/50 py-3 px-6 rounded-lg ${
          isLoading ? "cursor-not-allowed" : "cursor-pointer"
        }`}
        onClick={() => handleClick("logout")}
      >
        <LuLogOut className="text-xl" />
        {t("logout")}
      </button>
    </div>
  );
};

export default SideMenu;
