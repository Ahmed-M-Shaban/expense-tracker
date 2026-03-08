import { useSelector } from "react-redux";
// import { useGetUserInfoQuery } from "../features/user/userSlice";
import { selectCurrentToken } from "../features/auth/authSlice";
import { useGetUserInfoQuery } from "../features/auth/authApiSlice";

const useAuth = () => {
  const token = useSelector(selectCurrentToken);
  const { data } = useGetUserInfoQuery("get-user-info", {
    skip: !token,
  });

  if (token && data) {
    return data;
  } else {
    return null;
  }
};

export default useAuth;
