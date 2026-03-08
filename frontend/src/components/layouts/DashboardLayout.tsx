import { type ReactNode } from "react";
import useAuth from "../../hooks/useAuth";
import Navbar from "./Navbar";
import SideMenu from "./SideMenu";

const DashboardLayout = ({
  activeMenu,
  children,
}: {
  activeMenu: string;
  children: ReactNode;
}): ReactNode => {
  const userData = useAuth();

  return (
    <div className="">
      <Navbar activeMenu={activeMenu} />

      {userData && (
        <div className="flex">
          <div className="max-[1080px]:hidden">
            <SideMenu activeMenu={activeMenu} />
          </div>

          <div className="grow mx-5">{children}</div>
        </div>
      )}
    </div>
  );
};

export default DashboardLayout;
