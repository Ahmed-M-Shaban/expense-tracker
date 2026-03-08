import { Outlet, useLocation, useNavigate } from "react-router-dom";

import { useSelector } from "react-redux";
import { selectCurrentToken } from "./authSlice";
import { useGetUserInfoQuery } from "./authApiSlice";
import Spinner from "../../components/Spinner";

const RequireAuth = () => {
  const token = useSelector(selectCurrentToken);
  const { data, isLoading } = useGetUserInfoQuery("get-user-info", {
    skip: !token,
  });

  const navigate = useNavigate();
  const location = useLocation().pathname;

  const content = data ? (
    <Outlet />
  ) : isLoading ? (
    <Spinner size="xl" fullPage />
  ) : (
    <div className="flex flex-col items-center justify-center h-[60vh] gap-8">
      <span className="text-center capitalize text-text2/25 text-4xl font-medium font-Poppins">
        please log in to view this page.
      </span>
      <button
        className="bg-green-500 text-xl px-2 py-1.5 text-white rounded-lg cursor-pointer"
        onClick={() =>
          navigate("/login", { state: { location }, replace: true })
        }
      >
        login
      </button>
    </div>
  );

  return content;
};

export default RequireAuth;
