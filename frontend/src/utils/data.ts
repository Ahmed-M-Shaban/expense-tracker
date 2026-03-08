import {
  LuHandCoins,
  LuLayoutDashboard,
  // LuLogOut,
  LuWalletMinimal,
} from "react-icons/lu";

export const SIDE_MENU_DATA = [
  { id: "01", label: "dashboard", icon: LuLayoutDashboard, path: "/" },
  { id: "02", label: "income", icon: LuWalletMinimal, path: "/income" },
  { id: "03", label: "expense", icon: LuHandCoins, path: "/expense" },

  // { id: "06", label: "Logout", icon: LuLogOut, path: "logout" },
];
