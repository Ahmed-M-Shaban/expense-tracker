import { useSelector } from "react-redux";
import { useEffect, useRef, type ReactNode } from "react";

import { selectCurrentToken } from "./authSlice";
import { useGetUserInfoQuery, useRefreshMutation } from "./authApiSlice";
import Spinner from "../../components/Spinner";

interface AuthWrapperProps {
  children: ReactNode;
}
const AuthWrapper = ({ children }: AuthWrapperProps) => {
  const strictRef = useRef(false);
  const token = useSelector(selectCurrentToken);
  //  When logout the isUninitialized flag is true and there is no token, so we need a flag to know that this is not the first load.
  const trueSuccess = useRef(false);

  const [refresh, { isUninitialized, isLoading }] = useRefreshMutation();
  const { isLoading: userLoading } = useGetUserInfoQuery("get-user-info", {
    skip: !token,
  });

  const refreshToken = async () => {
    try {
      await refresh().unwrap();
    } catch (error) {
      // console.log(error);
    }
  };

  useEffect(() => {
    //  only for react strict mode
    if (strictRef.current === true || process.env.NODE_ENV !== "development") {
      if (!token) refreshToken();
      trueSuccess.current = true;
    }

    return () => {
      strictRef.current = true;
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (
    isLoading ||
    userLoading ||
    (isUninitialized && !token && !trueSuccess.current)
  ) {
    return <Spinner size="xl" fullPage />; // or <Spinner />
  }

  return <>{children}</>;
};

export default AuthWrapper;
